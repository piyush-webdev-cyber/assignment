# Academic Support Website

A modern, responsive React.js website for academic support services in the Tricity area (Chandigarh, Mohali, Panchkula).

## Features

- 🎨 **Modern Design**: Blue and black color theme with advanced animations
- 📱 **Fully Responsive**: Works perfectly on mobile and desktop
- ⚡ **Fast Performance**: Built with Vite for optimal performance
- 🎭 **Smooth Animations**: Powered by Framer Motion
- 📧 **Form Integration**: Email notifications via EmailJS (optional)
- 💬 **WhatsApp Integration**: Direct WhatsApp Business integration
- 🔍 **SEO Optimized**: Meta tags and semantic HTML

## Pages

- **Home**: Hero section, services overview, features, and CTAs
- **How It Works**: 3-step process explanation
- **Services**: Detailed service listings
- **Pricing**: Transparent pricing table
- **Submit Assignment**: Form with validation
- **Terms & Conditions**: Legal terms and disclaimers
- **Privacy Policy**: Privacy and data protection information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd academic-support-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Configuration

### EmailJS Setup (Optional)

To enable email notifications when forms are submitted:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Create a `.env` file in the root directory:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

**Note**: The form will still work without EmailJS - it will just open WhatsApp directly.

### WhatsApp Number

Update the WhatsApp number throughout the codebase:
- `src/components/Header.jsx`
- `src/components/Footer.jsx`
- `src/pages/Home.jsx`
- `src/pages/SubmitAssignment.jsx`

Current number: `918580641139` (8580641139)

### Admin Email

Update the admin email in `src/pages/SubmitAssignment.jsx`:
- Line 120: `to_email: 'admin@academicsupport.com'`

## Customization

### Colors

Edit `src/index.css` to customize the color scheme:
- Primary blue: `--primary-blue`
- Accent blue: `--accent-blue`
- Black shades: `--black-soft`, `--black-medium`, `--black-light`

### Content

- Update service descriptions in `src/pages/Services.jsx`
- Modify pricing in `src/pages/Pricing.jsx`
- Edit legal pages in `src/pages/TermsAndConditions.jsx` and `src/pages/PrivacyPolicy.jsx`

## Project Structure

```
academic-support-website/
├── public/
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Button.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Services.jsx
│   │   ├── Pricing.jsx
│   │   ├── SubmitAssignment.jsx
│   │   ├── TermsAndConditions.jsx
│   │   └── PrivacyPolicy.jsx
│   ├── App.jsx          # Main app component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
└── package.json
```

## Technologies Used

- **React 19**: UI library
- **React Router DOM**: Routing
- **Framer Motion**: Animations
- **React Icons**: Icon library
- **EmailJS**: Email service (optional)
- **Vite**: Build tool

## Deployment

### Hostinger Deployment

1. Build the project:
```bash
npm run build
```

2. Upload the `dist` folder contents to your Hostinger hosting

3. Configure your domain to point to the hosting

### Other Hosting Options

- **Netlify**: Connect your Git repository or drag & drop the `dist` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use GitHub Actions for automatic deployment

## Important Notes

- All services are for **academic guidance and reference purposes only**
- The website includes mandatory disclaimers about academic integrity
- Update contact information before going live
- Test the form submission flow thoroughly
- Ensure WhatsApp Business number is active

## Support

For questions or issues, please contact:
- WhatsApp: +91 85806 41139
- Email: support@academicsupport.com

## License

All rights reserved. This website is proprietary software.
