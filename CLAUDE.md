# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Lumière Noir** - A revolutionary fine-dining restaurant website designed as a digital art gallery. This Next.js 15.5.4 application combines culinary excellence with avant-garde visual artistry, featuring dramatic animations, interactive components, and an immersive user experience.

## Development Commands

### Running the Development Server
```bash
npm run dev
```
- Starts development server with Turbopack at http://localhost:3000
- Hot reload enabled for instant updates

### Building for Production
```bash
npm run build
```
- Creates optimized production build using Turbopack

### Starting Production Server
```bash
npm start
```
- Runs the built application in production mode

### Linting
```bash
npm run lint
```
- Runs ESLint with Next.js TypeScript configuration

## Architecture

### Technology Stack
- **Framework**: Next.js 15.5.4 with App Router
- **Build Tool**: Turbopack
- **UI Framework**: React 19.1.0
- **Animations**: Framer Motion, GSAP
- **3D/Visual Effects**: Three.js, @react-three/fiber, @react-three/drei
- **Styling**: Tailwind CSS 4 with custom jewel tone color system
- **Language**: TypeScript 5
- **Fonts**: Playfair Display, Cormorant Garamond, Inter, Cinzel (via next/font/google)
- **Utilities**: clsx, tailwind-merge, date-fns, lucide-react

### Project Structure

```
/app
  /components
    /ui                    # Reusable design system components
      - GradientText.tsx   # Animated gradient text
      - GlowButton.tsx     # Buttons with glow effects
      - ArtisticFrame.tsx  # Decorative frames
    /welcome               # Landing page animations
      - CurtainReveal.tsx  # Theater curtain animation
      - EnterButton.tsx    # Gallery entrance
    /gallery               # Gallery wall components
      - GalleryFrame.tsx   # Interactive dish frames
      - GalleryModal.tsx   # Dish detail modal
      - FloatingLights.tsx # Cursor-reactive lights
    /experience            # Split-screen experience
      - Slideshow.tsx      # Food artistry slideshow
      - TestimonialCarousel.tsx
    /events                # Event components
      - CountdownTimer.tsx # Live countdown
      - EventCard.tsx      # Event display
    /reservation           # Reservation system
      - ReservationForm.tsx
      - TicketConfirmation.tsx
    /chefs                 # Chef profiles
      - ChefPortrait.tsx   # Portrait with hover effect
      - ChefModal.tsx      # Chef bio modal
    /menu                  # Menu system
      - MenuCard.tsx       # Collectible menu cards
  /gallery                 # Gallery page
  /experience              # Experience page
  /events                  # Events page
  /reserve                 # Reservations page
  /chefs                   # Chefs page
  /menu                    # Menu page
  /vip                     # VIP lounge (password protected)
  /contact                 # Contact page
  /lib
    /data                  # Data models and mock data
      - gallery.ts         # Gallery items
      - experience.ts      # Slideshow & testimonials
      - events.ts          # Upcoming events
      - chefs.ts           # Chef profiles
      - menu.ts            # Menu items
    - utils.ts             # Utility functions (cn)
```

### Design System

#### Color Palette (Jewel Tones)
- **Emerald**: `#50C878` - Fresh, natural elements
- **Sapphire**: `#0F52BA` - Sophisticated, cool tones
- **Ruby**: `#E0115F` - Passionate, bold accents
- **Amethyst**: `#9966CC` - Luxurious, mystical
- **Gold**: `#FFD700` - Premium, highlighting
- **Silver**: `#C0C0C0` - Elegant neutrals
- **Charcoal**: `#1a1a1a` - Deep backgrounds
- **Deep Black**: `#0a0a0a` - Primary background

#### Typography System
- **Display Font** (`font-display`): Cinzel - For headings, hero text
- **Serif Font** (`font-serif`): Playfair Display - For emphasis
- **Elegant Font** (`font-elegant`): Cormorant Garamond - For descriptions
- **Sans Font** (`font-sans`): Inter - For body text, UI

#### Key Animation Patterns
1. **Curtain Reveal**: Theater-style opening animation (CurtainReveal.tsx)
2. **Frame Hover**: 3D pop-out effect with taste profile overlay
3. **Portrait Transform**: Chef photo → abstract painting on hover
4. **Floating Lights**: Cursor-reactive colored orbs
5. **Gradient Shift**: Animated background gradients (8s cycle)

### Key Features & Pages

#### 1. Home Page (`/`)
- Curtain reveal animation on first load
- "Enter Gallery" button with floating orbs
- Navigation to all main sections
- Feature cards (Masterpieces, New Exhibition, VIP Experience)

#### 2. Gallery (`/gallery`)
- Gridless masonry layout with z-depth effects
- Interactive frames with hover animations
- Taste profile overlays (sweet, savory, umami, spicy, acidic)
- Full-screen dish modals with chef stories
- Floating cursor-reactive lights

#### 3. Experience (`/experience`)
- Split-screen layout (50/50)
- Left: Auto-playing food artistry slideshow
- Right: Rotating celebrity testimonials
- Synchronized animations

#### 4. Events (`/events`)
- Live countdown timers for each event
- Color-coded event cards (ruby, sapphire, gold, emerald)
- Email subscription form
- Limited seat indicators

#### 5. Reservations (`/reserve`)
- Geometric form with morphing inputs
- Spotlight effects on field focus
- Animated ticket confirmation with confetti
- Downloadable reservation ticket

#### 6. Chefs (`/chefs`)
- Portrait grid with hover-to-painting effect
- Chef modals with philosophy, awards, signature dishes
- Exhibition-style presentation

#### 7. Menu (`/menu`)
- Category filtering (Masterpieces, New Exhibition, Cocktails, Desserts, Wines)
- Collectible card design with allergen warnings
- Taste profile bars
- Price tags with glow effects

#### 8. VIP Lounge (`/vip`)
- Password protection (password: "lumiere")
- Virtual kitchen tour access
- Chef's table booking
- Secret menu collection

#### 9. Contact (`/contact`)
- Contact form with animated inputs
- Location, phone, email, hours cards
- Interactive map placeholder

### Animation & Interaction Patterns

#### Framer Motion Animations
```tsx
// Standard entrance
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: index * 0.1 }}

// Hover scale
whileHover={{ scale: 1.05, y: -5 }}

// Tap feedback
whileTap={{ scale: 0.95 }}
```

#### Custom Keyframe Animations (globals.css)
- `shimmer`: Sliding gradient effect
- `float`: Gentle vertical movement
- `pulse-glow`: Opacity pulsing
- `gradient-shift`: Animated gradient backgrounds

#### Cursor-Reactive Elements
- FloatingLights component tracks mouse position
- Multiple colored orbs with different speeds
- Creates depth through parallax-like motion

### Data Models

#### GalleryItem
```typescript
{
  id: string;
  title: string;
  category: "dish" | "cocktail" | "interior" | "chef";
  image: string;
  description: string;
  chef?: string;
  tasteProfile?: {
    sweet: number;    // 0-10
    savory: number;
    umami: number;
    spicy: number;
    acidic: number;
  };
  ingredients?: string[];
  pairings?: string[];
  story?: string;
}
```

#### Chef
```typescript
{
  id: string;
  name: string;
  title: string;
  portrait: string;
  abstractArt: string;    // For hover effect
  bio: string;
  philosophy: string;
  signatureDishes: string[];
  awards: string[];
  origin: string;
  colorTheme: "ruby" | "sapphire" | "gold" | "emerald" | "amethyst";
}
```

### Important Notes

#### Performance Considerations
- Images are loaded via Next.js Image component with proper sizing
- Animations respect `prefers-reduced-motion`
- Heavy 3D components can be code-split if needed
- Turbopack enabled for faster builds

#### Responsive Design
- Mobile: Vertical layout, swipe gestures, simplified animations
- Tablet: 2-column grids, touch-optimized
- Desktop: Full effects, cursor interactions, multi-column layouts

#### Accessibility
- Reduced motion support in globals.css
- ARIA labels for interactive elements
- Keyboard navigation for all modals and forms
- High contrast jewel tones for visibility

#### Path Aliases
- `@/*` maps to project root
- Use for imports: `import { cn } from "@/lib/utils"`

#### Color Usage Guidelines
- **Gold**: Premium features, CTAs, highlights
- **Ruby**: Passion, cocktails, events
- **Sapphire**: Seafood, experiences, professionalism
- **Emerald**: Seasonal, fresh, natural
- **Amethyst**: Desserts, mixology, luxury

### Common Patterns

#### Creating New Animated Components
```tsx
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Component({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("base-classes", className)}
    >
      {/* Content */}
    </motion.div>
  );
}
```

#### Adding New Color Themes
1. Add color to globals.css `:root` section
2. Add to `@theme inline` with variants (400, 500, 600)
3. Update colorClasses objects in components
4. Use in gradient text or glow buttons
