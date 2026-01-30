# CJ Games - Premium Gaming Store

![CJ Games](https://img.shields.io/badge/CJ%20Games-Next.js%20Ecommerce-red?style=for-the-badge&logo=next.js)

A modern, professional, high-end gaming e-commerce website built with Next.js for premium PlayStation products. Features a dark, aggressive, elite design inspired by PlayStation, esports stores, and premium gaming dashboards.

## 🎨 Design Philosophy

- **Color Scheme**: Strict use of #000000 (background), #3D0000 (sections/cards), #950101 (accents), #FF0000 (CTAs)
- **Typography**: Inter font with uppercase headings, bold text, and clean readability
- **Visual Style**: Minimalist but bold, sharp edges, subtle red glows and gradients
- **Mood**: Professional AAA gaming brand - trustworthy, fast, competitive, console-focused

## 🚀 Features

- **Elite Gaming UI**: Dark theme by default with red accent glows and professional typography
- **Product Showcase**: High-end product cards with hover effects and quick actions
- **Hero Carousel**: Bold headlines with PlayStation-inspired imagery
- **Category Navigation**: Clean category cards with dark red backgrounds
- **Promotional Banners**: Mega sales and bundle deals with gradient backgrounds
- **Trust Indicators**: Professional badges for security, shipping, and support
- **Newsletter Signup**: Gaming-focused subscription with aggressive styling
- **Shopping Experience**: Cart, wishlist, and user authentication with wallet system
- **Responsive Design**: Mobile-first approach with smooth animations

## 🛠️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS with custom CJ Games color variables
- **Radix UI** - Accessible component primitives
- **Lucide React** - Gaming-appropriate icons

### State Management

- **React Context** - Client-side state for cart, wishlist, and authentication
- **Custom Hooks** - Reusable logic for mobile detection and notifications

### Development Tools

- **ESLint** - Code linting and quality assurance
- **PostCSS** - CSS processing with custom glow effects
- **Vercel Analytics** - Web analytics integration

## 📋 Prerequisites

- Node.js 18+
- npm or yarn (pnpm recommended but npm works)

## 🚀 Getting Started

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/cj-games.git
   cd cj-games
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Design System

### Colors (STRICT)

- **#000000**: Primary background (deep black, premium feel)
- **#3D0000**: Dark red for sections, cards, and subtle gradients
- **#950101**: Blood red for secondary accents and UI highlights
- **#FF0000**: Bright red for primary CTAs, buttons, hover states, and active elements

### Typography

- **Font Family**: Inter (sans-serif)
- **Headings**: Black weight, uppercase, tight tracking
- **Body Text**: Clean, readable, high contrast
- **Buttons/Nav**: Uppercase, bold, wide tracking

### Visual Effects

- **Glow Effects**: Subtle red glows on hover for buttons and interactive elements
- **Animations**: Scale transforms and smooth transitions
- **Shadows**: Minimal depth with red accent shadows
- **Borders**: Sharp edges with red accent borders

## 📖 Usage

### Browsing Products

- Navigate through categories: Games, Consoles, Controllers, PS VR2, Audio
- View product details with large galleries and specifications
- Use search and filtering (in development)

### Shopping

- Add products to cart or wishlist with hover glow effects
- View cart summary in navigation with item counts
- Proceed to checkout (mock implementation)

### User Account

- Sign up/login with mock authentication
- Manage wallet balance and profile
- Access wishlist and order history

## 📁 Project Structure

```
cj-games/
├── app/                    # Next.js App Router
│   ├── globals.css        # Custom CSS with CJ Games colors and glows
│   ├── layout.tsx         # Root layout with dark theme
│   └── page.tsx           # Home page with hero and sections
├── components/            # UI Components
│   ├── hero.tsx          # Bold hero carousel
│   ├── categories.tsx    # Category navigation cards
│   ├── product-card.tsx  # Product display with red accents
│   ├── navbar.tsx        # Navigation with uppercase styling
│   ├── footer.tsx        # Dark footer with professional links
│   └── ...
├── context/              # React Context providers
├── data/                 # Product data and categories
├── hooks/                # Custom hooks
└── lib/                  # Utilities
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Design Guidelines

- Use only the specified color palette
- Maintain uppercase styling for headings and buttons
- Implement glow effects on interactive elements
- Ensure high contrast for readability
- Keep animations subtle and professional

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Inspired by PlayStation design language

---

**Note**: This is a demo e-commerce application. All transactions and user data are simulated for demonstration purposes only.

Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
pnpm build
pnpm start
# or
npm run build
npm start
```

## 📖 Usage

### Browsing Products

- Navigate through different categories: Games, Consoles, Controllers, PS VR2, Audio
- Use the search bar to find specific products
- View product details, reviews, and specifications

### Shopping

- Add products to cart or wishlist
- View cart summary in the navigation
- Proceed to checkout (mock implementation)

### User Account

- Sign up or log in with mock authentication
- View wallet balance
- Manage wishlist

### Admin Features

- Product management (in development)
- Order tracking (in development)

## 📁 Project Structure

```
cj-games/
├── app/                    # Next.js App Router pages
│   ├── (pages)/           # Route groups
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── hero.tsx          # Hero carousel
│   ├── navbar.tsx        # Navigation header
│   ├── footer.tsx        # Site footer
│   ├── product-card.tsx  # Product display card
│   └── ...
├── context/              # React Context providers
│   ├── auth-context.tsx  # Authentication state
│   ├── cart-context.tsx  # Shopping cart state
│   └── wishlist-context.tsx # Wishlist state
├── data/                 # Static data
│   └── products.ts       # Product catalog
├── hooks/                # Custom React hooks
│   ├── use-mobile.ts     # Mobile detection
│   └── use-toast.ts      # Toast notifications
├── lib/                  # Utility functions
│   └── utils.ts          # Class name utilities
└── public/               # Static assets
```

## 🎨 Design System

The application uses a custom design system built on top of shadcn/ui:

- **Colors**: Dark theme with primary red accents (#CJ Games branding)
- **Typography**: Inter font family for modern, readable text
- **Components**: Accessible, reusable UI components
- **Spacing**: Consistent spacing scale using Tailwind CSS

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific settings:

```env
# Add your environment variables here
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

### Tailwind CSS

Custom colors and theme are defined in `tailwind.config.js` (if present) or through CSS variables in `globals.css`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Use TypeScript for all new code
- Follow the existing code style and naming conventions
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)

## 📞 Support

For support, email support@cjgames.com or join our Discord community.

---

**Note**: This is a demo e-commerce application. All transactions and user data are simulated for demonstration purposes only.
