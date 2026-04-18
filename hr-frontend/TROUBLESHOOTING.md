# Resume Upload Troubleshooting Guide

## If You See "Failed to Process Resume" Error

### Step 1: Open Browser Developer Console
1. Press **F12** or **Ctrl+Shift+I** to open Developer Tools
2. Click on the **Console** tab
3. Try uploading a resume again
4. Look for error messages in the console

### Step 2: Check for Common Issues

#### **Issue: PDF.js Worker Error**
- **Error in Console:** "Failed to extract text from PDF: Cross-Origin Request Blocked"
- **Solution:** This means the PDF.js worker URL from CDN is blocked
- **Fix:** Files are already updated to handle this better

#### **Issue: Mammoth Library Not Loading**
- **Error in Console:** "mammoth is not defined" or similar
- **Solution:** Word document library might not have loaded
- **Workaround:** Use PDF format or paste text manually

#### **Issue: Backend API Error**
- **Error in Console:** Shows error from backend API
- **Check:**
  1. Ensure backend is running: `http://127.0.0.1:8000/docs`
  2. Backend should show no errors in its terminal
  3. Check that `/ats/ingest` endpoint is accessible

#### **Issue: Timeout Error**
- **Error in Console:** "Network request timeout"
- **Cause:** API is taking too long (>30 seconds)
- **Solution:** Backend might be hung or processing slow
- **Fix:** Restart backend server

### Step 3: Try Workaround Options

**Option 1: Paste Resume Manually**
- Click on the resume upload area
- You'll see a "Or paste resume content manually:" section below
- Paste your resume text directly in the textarea
- Click "Process Resume"

**Option 2: Use a Different PDF**
- Try a simpler, smaller PDF file (< 2 MB)
- Ensure the PDF is not encrypted
- Try a PDF created from a Word document

**Option 3: Use Word Document**
- Convert your PDF to .docx format
- Upload the Word document
- Should work better than PDF in most cases

### Step 4: Verify Backend is Running

```bash
# In hr-ai-agent folder, run:
python -m uvicorn main:app --reload

# You should see:
# INFO:     Uvicorn running on http://127.0.0.1:8000
```

Check if backend is running at: `http://127.0.0.1:8000/docs`

### Step 5: Test API Directly

1. Open `http://127.0.0.1:8000/docs` in browser
2. Find the `/ats/ingest` endpoint
3. Click "Try it out"
4. Enter test data:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "backend",
  "resume": "Software engineer with 5 years of experience in Python and JavaScript. Skilled in building scalable backend systems, working with databases, and implementing REST APIs. Proficient in FastAPI, Django, Node.js, and cloud technologies like AWS.",
  "job_description": null
}
```
5. Click "Execute"
6. Should return a score and status

### Step 6: If API Test Works But Upload Doesn't

The issue is likely in the file extraction (PDF.js or Mammoth)

**Temporary Solution:** Use manual paste option
**Permanent Solution:** Files have been updated with better error handling

### Console Logging Tips

To see detailed logs of what's happening:

1. Open Console (F12 → Console tab)
2. Upload a resume
3. Look for these messages:
   - ✅ `"Submitting resume with payload:"` → File extracted successfully
   - ❌ `"PDF extraction error:"` → PDF reader failed
   - ❌ `"Word document extraction error:"` → Word parser failed
   - ❌ `"Resume submission error:"` → API call failed
   - ❌ `"File upload error:"` → General file processing error

### Contact Backend with Details

If still having issues, check backend logs:

```bash
# Backend logs should show:
# - Database connection status
# - Service initialization
# - API call received
# - Resume processing result
# - Database save result
```

## Quick Checklist

- [ ] Backend is running on http://127.0.0.1:8000
- [ ] Frontend is running on http://localhost:3000
- [ ] Browser console (F12) shows no errors
- [ ] Try with simpler PDF or Word file
- [ ] Try pasting resume text manually
- [ ] Test API endpoint directly with Swagger UI
- [ ] Restart both frontend and backend if persistent issues

## Files Updated for Better Error Handling

1. **ResumeUploadPage.jsx**
   - Better error messages
   - Detailed logging in console
   - Manual paste fallback option
   - Improved file validation

2. **apiClient.js**
   - Increased timeout from 10s to 30s
   - Better error handling

---

**Still having issues?** Check the browser console (F12) for the exact error message and let me know what it says!
