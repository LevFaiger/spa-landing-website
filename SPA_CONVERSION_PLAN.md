# SPA Conversion Plan

## Current State Analysis
- Multi-page Next.js application with separate routes
- Current pages with real content:
  - `src/app/page.tsx` - Home (Navigation + HeroSection only) 
  - `src/app/about/page.tsx` - Complete about content (bio, experience, facts, partners)
  - `src/app/services/page.tsx` - Full services content (Training, Consulting, CFO services)
  - `src/app/contact/page.tsx` - Contact form + social QR codes + direct contact info
- Navigation uses Next.js routing
- Section components in `/components/sections/` are OUTDATED and deleted

## Target State: Single Page Application
Convert to a single-page layout where all content is on one page with smooth scrolling navigation.

## Implementation Steps

### 1. Extract and Create New Section Components
**Real Content Sources to Extract:**

**About Section** (`src/app/about/page.tsx`):
- Personal bio and experience (26+ years)
- Facts grid (experience, projects, approach)
- Partners/clients logos section
- CTA with ConsultationButton

**Services Section** (`src/app/services/page.tsx`):
- 3 main service areas:
  1. **Обучение** - Online courses, workshops, course creation
  2. **Финансовый консалтинг** - Financial modeling, auditing, business plans
  3. **CFO Services** - Independent director, deal support
- Each with detailed descriptions and CTA buttons

**Contact Section** (`src/app/contact/page.tsx`):
- Contact form with validation and success/error states
- Social QR codes section (LinkedIn, Telegram, Email)
- Direct contact info section
- Final CTA section

### 2. Create New Section Components

**AboutSection.tsx** - Extract from about page:
- Personal bio (4 paragraphs of experience)
- Facts grid (26+ years, 100+ projects, boutique approach) 
- Partners section with 11 partner logos
- CTA with ConsultationButton

**ServicesSection.tsx** - Extract from services page with accordion details:
- Overview: 3 main service cards (Training, Consulting, CFO)
- **Accordion Implementation**: Each service expandable to show detail content
- Training details: Online course, group workshops, educational programs, pricing table
- Consulting details: 5 service formats, process steps, testimonials
- CFO details: 3 service types, pricing table, testimonials
- Convert "Подробнее" buttons to expand/collapse toggles
- Smooth animations for expand/collapse states

**ContactSection.tsx** - Extract from contact page:
- Contact form with full validation (name, email, message)
- Success/error state handling
- QR codes section (LinkedIn, Telegram, Email)
- Direct contact info (email, phone, telegram)
- Final CTA section

### 3. Update Main Page Structure
Modify `src/app/page.tsx` to include all sections:
```tsx
export default function HomePage() {
  return (
    <div>
      <Navigation />
      <HeroSection id="home" />
      <AboutSection id="about" />
      <ServicesSection id="services" />
      <ContactSection id="contact" />
    </div>
  );
}
```

### 4. Navigation Update
Update `src/components/navigation/Navigation.tsx`:
- Replace Next.js Link routing with anchor links
- Use `href="#about"`, `href="#services"`, `href="#contact"`
- Add smooth scrolling behavior
- Implement active section highlighting

### 5. Smooth Scrolling Implementation
- Add CSS smooth scroll behavior
- Implement scroll observers for active navigation states
- Handle mobile navigation collapse on section click
- Add scroll-to-top functionality

### 6. Content Migration Details

**From About Page:**
- Hero section with title
- Main biographical content (4 paragraphs)
- Facts section with 3-column grid
- Partners section with 11 partner logos
- CTA section with ConsultationButton

**From Services Page:**
- Services hero section
- 3 main service cards in responsive grid
- Each service has detailed sub-services
- CTA buttons linking to detail pages (convert to contact anchors)

**From Contact Page:**
- Contact form with full functionality
- QR codes section
- Direct contact information
- Final CTA section

### 7. Route Cleanup
- Remove unused page files after migration
- Update internal link references  
- Remove detail page routes (training-details, consulting-details, cfo-details)
- Convert service detail CTAs to scroll to contact

### 8. Technical Implementation

**Smooth Scrolling CSS:**
```css
html {
  scroll-behavior: smooth;
}
```

**Active Section Detection:**
```javascript
useEffect(() => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id);
      }
    });
  });
});
```

**Navigation Structure:**
```jsx
<nav>
  <a href="#home">Главная</a>
  <a href="#about">Кто я</a>
  <a href="#services">Услуги</a>
  <a href="#contact">Контакты</a>
</nav>
```

### 9. Testing & Validation
- Test smooth scrolling on all devices
- Verify all sections display correctly
- Test contact form functionality
- Validate responsive design
- Check loading performance
- Test navigation active states

## Benefits of SPA Approach
- Faster navigation (no page reloads)
- Better user experience with smooth scrolling
- Easier maintenance (single page structure)  
- Improved mobile experience
- Better for landing page conversion rates
- Single scroll experience showcases all services

## Multi-Language Strategy
**Phase 1: Russian SPA (Current Focus)**
- Implement complete SPA functionality in Russian
- Use existing Russian content from current pages
- Test and perfect all features (accordion, navigation, smooth scrolling)

**Phase 2: English Support (Future)**
- Add English translation support using existing `useTranslation` hook
- Maintain single SPA codebase with language toggle
- URL structure: `/` (Russian), `/en` (English)
- Language switcher in navigation

## Service Details Accordion Strategy
**Current Service Links Strategy:**
- `href="/training-details"` → Accordion expand for training details
- `href="/consulting-details"` → Accordion expand for consulting details  
- `href="/cfo-details"` → Accordion expand for CFO details

**Implementation Details:**
- Each service card has expand/collapse state
- Clicking "Подробнее" toggles detailed content visibility
- Smooth slide animation (300ms transition)
- Only one accordion can be open at a time (optional)
- Mobile-optimized with proper touch targets
- Preserve all current detail page content within accordions

## Implementation Priority
1. ✅ Delete outdated section components
2. ✅ Update SPA conversion plan with accordion strategy
3. Create AboutSection from about page content
4. Create ServicesSection with accordion implementation
5. Create ContactSection from contact page content
6. Update main page to include all sections
7. Update navigation for anchor links and smooth scrolling
8. Add accordion animations and interactions
9. Test complete SPA functionality
10. Add English language support (Phase 2)
11. Clean up unused page files

## Technical Implementation Details

### Accordion Component Structure
```tsx
// ServicesSection with accordion
const [expandedService, setExpandedService] = useState<string | null>(null);

const toggleService = (serviceId: string) => {
  setExpandedService(expandedService === serviceId ? null : serviceId);
};

// Service card with expandable content
<div className="service-card">
  <div className="service-overview">...</div>
  <button onClick={() => toggleService('training')}>
    {expandedService === 'training' ? 'Свернуть' : 'Подробнее об обучении'}
  </button>
  <div className={`service-details ${expandedService === 'training' ? 'expanded' : 'collapsed'}`}>
    {/* Full training-details page content */}
  </div>
</div>
```

### Smooth Scrolling CSS
```css
html {
  scroll-behavior: smooth;
}

.service-details {
  max-height: 0;
  overflow: hidden;
  transition: max-height 300ms ease-in-out;
}

.service-details.expanded {
  max-height: 2000px; /* Large enough value */
}
```

### Navigation Structure Update
```tsx
// Convert from Next.js Links to anchor links
<nav>
  <a href="#home" className="nav-link">Главная</a>
  <a href="#about" className="nav-link">Кто я</a>
  <a href="#services" className="nav-link">Услуги</a>
  <a href="#contact" className="nav-link">Контакты</a>
</nav>
```

## Files to Create/Modify
- **Replace:** `src/components/sections/AboutSection.tsx` - Real about page content
- **Replace:** `src/components/sections/ServicesSection.tsx` - Accordion implementation
- **Create:** `src/components/sections/ContactSection.tsx` - Full contact functionality
- **Modify:** `src/app/page.tsx` - Add all sections with proper IDs
- **Modify:** `src/components/navigation/Navigation.tsx` - Anchor links + active detection
- **Add:** CSS for smooth scrolling and accordion animations
- **Remove:** Unused page files after successful testing

## Success Criteria
- ✅ All content from separate pages preserved in SPA format
- ✅ Smooth navigation between sections
- ✅ Working accordion functionality for service details
- ✅ Responsive design maintained
- ✅ Contact form functionality preserved
- ✅ Partner logos and links working
- ✅ All images loading correctly
- ✅ Mobile experience optimized