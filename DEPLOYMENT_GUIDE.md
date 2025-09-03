# Render Deployment Guide

## Quick Fix for the Error

The error occurs because Render is trying to run the production server instead of serving static files.

## Solution 1: Use the Updated render.yaml

The render.yaml file has been updated to use 'type: static' instead of 'type: web'.

## Solution 2: Manual Deployment Steps

1. **Push your code to GitHub**
2. **Go to Render.com**
3. **Create New Static Site**
4. **Connect your GitHub repository**
5. **Configure:**
   - Build Command: \
pm install && npm run build\
   - Publish Directory: \out\
   - Node Version: 18

## Solution 3: Alternative - Use Vercel (Recommended)

Vercel is specifically designed for Next.js and handles static export automatically:

1. Go to vercel.com
2. Import your GitHub repository
3. Deploy automatically (no configuration needed)

## Files Ready for Deployment:
- ✅ render.yaml (updated for static site)
- ✅ next.config.js (configured for static export)
- ✅ out/ directory (generated static files)
- ✅ All assets and styling

Your portfolio is ready to deploy!
