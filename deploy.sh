#!/bin/bash

echo "🚀 Digital Calendar - Quick Deployment Script"
echo "=============================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - Digital Calendar ready for deployment"
fi

# Check if remote origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "⚠️  No Git remote found. Please add your GitHub repository:"
    echo "   git remote add origin https://github.com/yourusername/your-repo.git"
    echo "   git push -u origin main"
    echo ""
    echo "Then run this script again or deploy manually using the instructions in DEPLOYMENT_INSTRUCTIONS.md"
    exit 1
fi

echo "🔨 Building the application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    echo "📤 Pushing to GitHub..."
    git add .
    git commit -m "Ready for deployment - $(date)"
    git push origin main
    
    echo ""
    echo "🎉 Code pushed to GitHub successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Go to https://vercel.com"
    echo "2. Import your GitHub repository"
    echo "3. Add environment variables (see DEPLOYMENT_INSTRUCTIONS.md)"
    echo "4. Deploy!"
    echo ""
    echo "📖 Full instructions: DEPLOYMENT_INSTRUCTIONS.md"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
