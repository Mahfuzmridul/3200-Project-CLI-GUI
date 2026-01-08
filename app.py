"""
SecureVision Analytics - React Frontend + Flask Backend
Modern web-based security analysis platform
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import sys
import threading
from datetime import datetime
import json

# Add modules to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from modules.log_collector import collect_windows_logs
from modules.file_parser import parse_evtx_file, parse_csv_log, parse_json_log
from modules.analyzer import detect_basic_anomalies
from modules.utils import (
    save_json_report,
    save_csv_report,
    save_text_summary,
    save_html_report,
    ensure_dir,
)
from modules.ai_analyzer import (
    analyze_report_with_ai,
    analyze_pcap_with_ai,
    get_ai_provider,
)
from modules.report_manager import list_reports_by_category
from modules.pcap_uploader import list_files as list_pcap_files_backend
from modules.pcap_analyzer import generate_report as auto_analyze_pcap
from config import (
    REPORT_DIR,
    USER_LOG_DIR,
    DEFAULT_LOG_TYPE,
    UPLOAD_DIR,
    AI_ANALYSIS_ENABLED,
)

app = Flask(__name__, static_folder="frontend/build", static_url_path="")
CORS(app)

# Ensure directories
ensure_dir(REPORT_DIR)
ensure_dir(USER_LOG_DIR)
ensure_dir(UPLOAD_DIR)

# Global state
stats = {"total_events": 0, "critical_alerts": 0, "total_reports": 0, "pcap_files": 0}
analysis_state = {
    "running": False,
    "progress": 0,
    "message": "Ready",
    "results": [],
    "type": None,
}


# ============== Frontend Routes ==============
@app.route("/")
def serve_react():
    """Serve React app"""
    return send_from_directory(app.static_folder, "index.html")


@app.route("/<path:path>")
def serve_static(path):
    """Serve static files"""
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")


# ============== API Routes ==============
@app.route("/api/stats")
def get_stats():
    """Get dashboard statistics"""
    try:
        reports = list_reports_by_category(REPORT_DIR)
        stats["total_reports"] = sum(len(r) for r in reports.values())

        pcap_files = list_pcap_files_backend()
        stats["pcap_files"] = len(pcap_files) if pcap_files else 0

        return jsonify(stats)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/ai-config")
def get_ai_config():
    """Get AI configuration status"""
    try:
        provider = get_ai_provider()
        return jsonify(
            {
                "enabled": AI_ANALYSIS_ENABLED,
                "provider": provider if provider else "Not configured",
            }
        )
    except:
        return jsonify({"enabled": False, "provider": "Not configured"})


@app.route("/api/upload-log", methods=["POST"])
def upload_log():
    """Upload log file"""
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file provided"}), 400

        file = request.files["file"]
        if not file.filename:
            return jsonify({"error": "No file selected"}), 400

        filepath = os.path.join(USER_LOG_DIR, file.filename)
        file.save(filepath)

        return jsonify(
            {
                "success": True,
                "filename": file.filename,
                "size": os.path.getsize(filepath),
            }
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/upload-pcap", methods=["POST"])
def upload_pcap():
    """Upload PCAP file"""
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file provided"}), 400

        file = request.files["file"]
        if not file.filename:
            return jsonify({"error": "No file selected"}), 400

        filepath = os.path.join(UPLOAD_DIR, file.filename)
        file.save(filepath)

        return jsonify(
            {
                "success": True,
                "filename": file.filename,
                "size": os.path.getsize(filepath),
            }
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/analyze-log", methods=["POST"])
def analyze_log():
    """Start log analysis"""
    try:
        data = request.json
        mode = data.get("mode", "automatic")
        filename = data.get("filename", "")
        ai_enabled = data.get("ai_enabled", False)

        thread = threading.Thread(
            target=run_log_analysis, args=(mode, filename, ai_enabled), daemon=True
        )
        thread.start()

        return jsonify({"success": True, "message": "Analysis started"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


def run_log_analysis(mode, filename, ai_enabled):
    """Run log analysis in background"""
    global analysis_state, stats

    try:
        analysis_state.update(
            {
                "running": True,
                "progress": 10,
                "message": "Collecting logs...",
                "results": [],
                "type": "log",
            }
        )

        if mode == "automatic":
            df = collect_windows_logs(DEFAULT_LOG_TYPE)
        else:
            filepath = os.path.join(USER_LOG_DIR, filename)
            ext = os.path.splitext(filepath)[1].lower()

            if ext == ".evtx":
                df = parse_evtx_file(filepath)
            elif ext == ".csv":
                df = parse_csv_log(filepath)
            elif ext == ".json":
                df = parse_json_log(filepath)
            else:
                analysis_state.update(
                    {"message": f"Unsupported format: {ext}", "running": False}
                )
                return

        if df is None or df.empty:
            analysis_state.update({"message": "No logs found", "running": False})
            return

        stats["total_events"] = len(df)
        analysis_state["progress"] = 40
        analysis_state["message"] = "Analyzing anomalies..."

        findings = detect_basic_anomalies(df)
        stats["critical_alerts"] += sum(
            1 for f in findings if "CRITICAL" in f or "🔴" in f
        )

        analysis_state["progress"] = 70
        analysis_state["message"] = "Generating reports..."

        from modules.report_numbering import get_next_report_number

        report_num = get_next_report_number(REPORT_DIR, "log_analysis")

        save_json_report(df, REPORT_DIR, report_number=report_num)
        save_csv_report(df, REPORT_DIR, report_number=report_num)
        save_text_summary(findings, REPORT_DIR, report_number=report_num)
        save_html_report(df, findings, REPORT_DIR, report_number=report_num)

        stats["total_reports"] += 1

        if ai_enabled and AI_ANALYSIS_ENABLED:
            analysis_state["progress"] = 85
            analysis_state["message"] = "Running AI analysis..."
            try:
                analyze_report_with_ai(
                    df, findings, REPORT_DIR, report_number=report_num
                )
            except:
                pass

        analysis_state.update(
            {
                "progress": 100,
                "message": "Analysis complete!",
                "results": findings,
                "running": False,
            }
        )

    except Exception as e:
        analysis_state.update({"message": f"Error: {str(e)}", "running": False})


@app.route("/api/analyze-pcap", methods=["POST"])
def analyze_pcap():
    """Start PCAP analysis"""
    try:
        data = request.json
        filename = data.get("filename", "")
        ai_enabled = data.get("ai_enabled", False)

        if not filename:
            return jsonify({"error": "No filename provided"}), 400

        thread = threading.Thread(
            target=run_pcap_analysis, args=(filename, ai_enabled), daemon=True
        )
        thread.start()

        return jsonify({"success": True, "message": "PCAP analysis started"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


def run_pcap_analysis(filename, ai_enabled=False):
    """Run PCAP analysis in background"""
    global analysis_state, stats

    try:
        analysis_state.update(
            {
                "running": True,
                "progress": 20,
                "message": f"Analyzing {filename}...",
                "type": "pcap",
            }
        )

        filepath = os.path.join(UPLOAD_DIR, filename)
        report_file, report_num = auto_analyze_pcap(filepath, REPORT_DIR)

        if report_file:
            with open(report_file, "r", encoding="utf-8") as f:
                content = f.read()

            analysis_state["results"] = [content]
            stats["total_reports"] += 1

            # AI Analysis if enabled
            if ai_enabled and AI_ANALYSIS_ENABLED:
                analysis_state["progress"] = 85
                analysis_state["message"] = "Running AI analysis..."
                try:
                    analyze_pcap_with_ai(content, REPORT_DIR, report_number=report_num)
                except:
                    pass

        analysis_state.update(
            {"progress": 100, "message": "PCAP analysis complete!", "running": False}
        )

    except Exception as e:
        analysis_state.update({"message": f"Error: {str(e)}", "running": False})


@app.route("/api/status")
def get_status():
    """Get analysis status"""
    return jsonify(analysis_state)


@app.route("/api/reports")
def get_reports():
    """Get all reports"""
    try:
        reports = list_reports_by_category(REPORT_DIR)

        formatted = []
        for category, report_list in reports.items():
            for report in report_list:
                formatted.append(
                    {
                        "name": report["name"],
                        "category": category,
                        "size": report["size"],
                        "modified": report["modified"].isoformat(),
                        "path": report["path"],
                    }
                )

        return jsonify(formatted)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/pcap-files")
def get_pcap_files():
    """Get uploaded PCAP files"""
    try:
        files = list_pcap_files_backend()

        formatted = []
        if files:
            for filename in files:
                filepath = os.path.join(UPLOAD_DIR, filename)
                if os.path.exists(filepath):
                    formatted.append(
                        {
                            "name": filename,
                            "size": os.path.getsize(filepath),
                            "modified": datetime.fromtimestamp(
                                os.path.getmtime(filepath)
                            ).isoformat(),
                        }
                    )

        return jsonify(formatted)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/report/<path:filename>")
def download_report(filename):
    """Download report file"""
    try:
        for category in ["log_analysis", "pcap_analysis"]:
            filepath = os.path.join(REPORT_DIR, category, filename)
            if os.path.exists(filepath):
                return send_from_directory(
                    os.path.dirname(filepath),
                    os.path.basename(filepath),
                    as_attachment=True,
                )

        return jsonify({"error": "Report not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/report/delete/<path:filename>", methods=["DELETE"])
def delete_report(filename):
    """Delete report file"""
    try:
        for category in ["log_analysis", "pcap_analysis"]:
            filepath = os.path.join(REPORT_DIR, category, filename)
            if os.path.exists(filepath):
                os.remove(filepath)
                return jsonify({"success": True, "message": "Report deleted"})

        return jsonify({"error": "Report not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    print("\n" + "=" * 70)
    print("🛡️  SecureVision Analytics - React + Flask")
    print("=" * 70)
    print("\n✨ Starting server...")
    print(f"📂 Reports: {REPORT_DIR}")
    print(f"📂 Uploads: {UPLOAD_DIR}")
    print("\n🌐 Open your browser:")
    print("\n    http://localhost:5000")
    print("\n💡 For development, run React dev server on port 3000")
    print("=" * 70 + "\n")

    app.run(debug=True, host="0.0.0.0", port=5000, use_reloader=False)
