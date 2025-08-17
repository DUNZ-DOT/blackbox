#!/bin/bash

echo "🚀 Setting up Google Integration for Digital Calendar"
echo "=================================================="

# Install required dependencies
echo "📦 Installing required dependencies..."
npm install next-auth @next-auth/prisma-adapter googleapis
npm install --save-dev @types/google.accounts @types/gapi @types/gapi.client.calendar

# Create .env.local template if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local template..."
    cat > .env.local << EOL
# Google OAuth Configuration
GOOGLE_CLIENT_ID=763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:8000
NEXTAUTH_SECRET=$(openssl rand -base64 32)

# Optional: Database URL for persistent storage
# DATABASE_URL=your_database_url_here
EOL
    echo "✅ Created .env.local with updated Google OAuth credentials"
else
    echo "ℹ️  .env.local already exists with correct credentials"
fi

# Create necessary directories
echo "📁 Creating required directories..."
mkdir -p src/app/api/auth/[...nextauth]
mkdir -p src/app/api/google-calendar
mkdir -p src/app/auth

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Follow the Google Cloud Console setup in GOOGLE_INTEGRATION_GUIDE.md"
echo "2. Update your .env.local file with real Google OAuth credentials"
echo "3. Replace the mock components with the real Google integration code"
echo "4. Test the authentication flow"
echo ""
echo "📖 See GOOGLE_INTEGRATION_GUIDE.md for detailed instructions"
