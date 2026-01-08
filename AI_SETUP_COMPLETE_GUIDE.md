# 🤖 AI Configuration Guide - SecureVision Analytics

## Why AI is "Not Configured"

Your AI status shows "Not configured" because **you need to set up an API key** for one of the supported AI providers.

## 📍 Where AI Reports Are Located

When AI analysis is enabled and runs successfully, AI reports are saved as:

- **Location:** `reports/log_analysis/` or `reports/pcap_analysis/`
- **Filename pattern:** `ai_report_X.md` (Markdown format)
- **Example:** `ai_report_1.md`, `ai_report_2.md`

These files contain:

- ✅ **Threat Analysis** - Detailed security threat assessment
- ✅ **Risk Prioritization** - Critical, High, Medium, Low risk items
- ✅ **Attack Patterns** - Detected attack vectors and techniques
- ✅ **Recommendations** - Step-by-step remediation guidance
- ✅ **Executive Summary** - High-level overview for management

---

## 🚀 How to Enable AI Analysis

### Option 1: Google Gemini (✨ **FREE** - Recommended for beginners)

**Step 1:** Get a FREE API key

1. Go to: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy your key

**Step 2:** Set the environment variable

**On Windows (PowerShell):**

```powershell
$env:GOOGLE_API_KEY = "your-api-key-here"
python app.py
```

**On Windows (CMD):**

```cmd
set GOOGLE_API_KEY=your-api-key-here
python app.py
```

**Permanently (Windows):**

1. Search "Environment Variables" in Windows
2. Click "Edit the system environment variables"
3. Click "Environment Variables"
4. Under "User variables", click "New"
5. Variable name: `GOOGLE_API_KEY`
6. Variable value: your API key
7. Click OK, restart your terminal

---

### Option 2: OpenAI (ChatGPT) - Paid

**Step 1:** Get API key

1. Go to: https://platform.openai.com/api-keys
2. Create account and add payment method
3. Click "Create new secret key"
4. Copy your key (starts with `sk-`)

**Step 2:** Set environment variable

```powershell
$env:OPENAI_API_KEY = "sk-your-key-here"
```

---

### Option 3: Anthropic (Claude) - Paid

**Step 1:** Get API key

1. Go to: https://console.anthropic.com/
2. Create account
3. Go to API Keys section
4. Copy your key

**Step 2:** Set environment variable

```powershell
$env:ANTHROPIC_API_KEY = "your-key-here"
```

---

### Option 4: Ollama (Local AI) - FREE, runs on your computer

**Step 1:** Install Ollama

1. Download from: https://ollama.com/download
2. Install and run it
3. Pull a model: `ollama pull llama2`

**Step 2:** Start Ollama server

```cmd
ollama serve
```

**Step 3:** No environment variable needed! Just ensure Ollama is running.

---

## 🔧 Testing Your AI Configuration

### Method 1: Check via GUI Dashboard

1. Open http://localhost:5000
2. Look at top-right corner
3. You should see: **🤖 AI: gemini** (or openai, anthropic, ollama)

### Method 2: Run a test analysis

1. Go to "Log Analysis" tab
2. Upload a log file (or use automatic mode)
3. ✅ **Check "Enable AI Analysis"**
4. Click "Start Analysis"
5. Wait for completion
6. Go to "Reports" tab
7. Look for files starting with **`ai_report_`**

---

## 📂 Viewing AI Reports

### Via Web GUI:

1. Go to **Reports** tab
2. Search for: `ai_report`
3. Click **📥 Download** to view the AI analysis

### Via File Explorer:

1. Navigate to: `E:\RUET\Project 3200\merged_analyzer\reports\`
2. Open `log_analysis` or `pcap_analysis` folder
3. Look for `ai_report_X.md` files
4. Open with any text editor or Markdown viewer

---

## 🎯 AI Report Example Structure

```markdown
# 🔒 AI-Powered Security Analysis Report

## 🎯 Executive Summary

[High-level overview of security posture]

## ⚠️ Critical Findings

1. **SQL Injection Detected** - SEVERITY: CRITICAL
   - Attack Vector: Login form
   - Recommendation: Implement parameterized queries

## 🔍 Detailed Analysis

[In-depth analysis of each security event]

## 📊 Risk Assessment

- Critical: 2 issues
- High: 5 issues
- Medium: 12 issues

## ✅ Recommendations

1. Immediate actions (0-24 hours)
2. Short-term fixes (1-7 days)
3. Long-term improvements (1-3 months)
```

---

## ❓ Troubleshooting

### "AI: Not configured" persists after setting key

**Solution:** Restart the Flask server

```cmd
# Stop server (Ctrl+C)
# Restart:
python app.py
```

### AI analysis fails with error

**Check:**

1. Is the environment variable set correctly?
   ```powershell
   echo $env:GOOGLE_API_KEY
   ```
2. Is the API key valid?
3. Do you have internet connection? (except for Ollama)
4. Check the terminal for error messages

### No ai_report files generated

**Possible causes:**

1. AI checkbox was not enabled during analysis
2. AI provider failed (check terminal logs)
3. No API key was configured
4. API rate limit exceeded

---

## 💰 Cost Comparison

| Provider             | Cost               | Speed  | Quality   | Setup   |
| -------------------- | ------------------ | ------ | --------- | ------- |
| **Google Gemini**    | FREE (with limits) | Fast   | Good      | Easy ⭐ |
| **Ollama**           | FREE               | Medium | Good      | Medium  |
| **OpenAI GPT-4**     | ~$0.03/1K tokens   | Fast   | Excellent | Easy    |
| **Anthropic Claude** | ~$0.015/1K tokens  | Fast   | Excellent | Easy    |

**Recommendation:** Start with **Google Gemini** (FREE) for testing!

---

## 🔐 Security Best Practices

1. **Never commit API keys to Git**
2. **Use environment variables** instead of hardcoding
3. **Rotate keys** regularly
4. **Set spending limits** on paid providers
5. **Monitor usage** to avoid surprise bills

---

## 📞 Need Help?

1. Check terminal logs for detailed error messages
2. Verify API key is correctly set:
   ```powershell
   $env:GOOGLE_API_KEY
   ```
3. Test API key with a simple curl command
4. Check provider's status page for outages

---

## ✅ Quick Start Checklist

- [ ] Choose AI provider (Gemini recommended)
- [ ] Get API key from provider website
- [ ] Set environment variable
- [ ] Restart Flask server: `python app.py`
- [ ] Check dashboard shows AI configured
- [ ] Run analysis with AI checkbox enabled
- [ ] Check Reports tab for `ai_report_X.md` files
- [ ] Review AI insights and recommendations

---

**🎉 Once configured, every analysis will generate AI-powered insights automatically!**
