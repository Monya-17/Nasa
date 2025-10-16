# 🔑 How to Get Your NASA API Key

## Step 1: Go to NASA API Website
1. Open your web browser
2. Go to: **https://api.nasa.gov/**
3. You'll see the NASA API homepage

## Step 2: Generate Your API Key
1. Look for the **"Generate API Key"** button (usually in the top right)
2. Click on it
3. You'll be taken to a registration form

## Step 3: Fill Out the Form
Fill out these fields:
- **First Name**: Your first name
- **Last Name**: Your last name  
- **Email**: Your email address
- **Purpose**: Describe your project (e.g., "NASA Healthy Cities Platform for urban environmental monitoring")

## Step 4: Submit and Get Your Key
1. Click **"Submit"** or **"Generate API Key"**
2. Your API key will be displayed on the screen
3. **Copy the key** - it looks like: `DEMO_KEY` or a long string of letters/numbers

## Step 5: Add Key to Your Project
1. Open your `.env` file in the project
2. Replace `NASA_API_KEY=DEMO_KEY` with `NASA_API_KEY=your_actual_key_here`
3. Save the file

## Step 6: Test Your Key
Run this command to test:
```bash
node test-apis.js
```

## 🎯 **Important Notes:**
- ✅ **It's completely FREE**
- ✅ **No credit card required**
- ✅ **Takes 2 minutes**
- ✅ **Unlimited requests for personal use**
- ✅ **Works immediately**

## 🔗 **Direct Links:**
- **NASA API Homepage**: https://api.nasa.gov/
- **Generate Key**: https://api.nasa.gov/api-key/

## 📞 **Need Help?**
If you have trouble:
1. Check your email for the API key
2. Make sure you copied the entire key
3. Restart your server after adding the key
4. Run `node test-apis.js` to verify it works

**That's it! You'll have real NASA satellite data in minutes!** 🚀








