# Mariposa Art Gallery

A beautiful Next.js art gallery application featuring a curated collection of contemporary artwork from talented artists around the world.

## Features

- 🎨 Browse artwork by category (painting, sculpture, photography, digital, mixed media, drawing)
- 🛒 Shopping cart functionality with local storage
- 👤 Artist dashboard for adding new artwork
- 🦋 Mariposa-themed design with aquamarine color palette
- 📱 Responsive design for all devices
- 🎭 Stylistic "Dancing Script" font for titles

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom aquamarine theme
- **UI Components**: Radix UI primitives with shadcn/ui
- **Storage**: Local Storage (no database required)
- **Icons**: Lucide React
- **Fonts**: Dancing Script for stylistic titles

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- \`app/\` - Next.js app router pages and layouts
- \`components/\` - Reusable UI components
- \`lib/\` - Utility functions and local storage service
- \`hooks/\` - Custom React hooks
- \`public/\` - Static assets

## Color Theme

The application uses a custom aquamarine color palette:
- Primary: Aquamarine (#40E0D0)
- Accent: Turquoise variations
- Background: Clean whites and subtle grays

## Local Storage

All data is stored locally in the browser:
- Artwork collection with sample data
- Shopping cart items
- User authentication state

## Sample Data

The application comes with pre-loaded sample artwork featuring aquamarine and butterfly themes to match the Mariposa (butterfly) branding.

## Development

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint

## License

This project is open source and available under the MIT License.