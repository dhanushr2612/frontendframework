# Responsive Card Gallery

A beautiful, responsive card gallery built with the Bulma CSS framework featuring interactive cards with images and text content.

## 🚀 Features

### Responsive Design
- **Mobile-first approach**: Optimized for all screen sizes
- **Flexible grid layout**: Cards adapt from 1 column (mobile) to 3 columns (desktop)
- **Touch-friendly**: Optimized for mobile devices with touch gestures

### Card Components
- **Beautiful cards** with hover effects and animations
- **Image optimization**: Responsive images with loading states
- **Rich content**: Titles, subtitles, descriptions, and tags
- **Interactive footer**: Like, Share, and Save functionality

### Interactive Features
- **Click interactions**: Cards respond to clicks with smooth animations
- **Like functionality**: Heart animation with color changes
- **Share capability**: Uses Web Share API with clipboard fallback
- **Save feature**: Local storage integration with visual feedback
- **Keyboard navigation**: Full keyboard accessibility support

### Visual Enhancements
- **Smooth animations**: Fade-in effects and hover transitions
- **Gradient backgrounds**: Beautiful color schemes
- **Loading states**: Visual feedback for user interactions
- **Notification system**: Toast notifications for user actions

## 📱 Responsive Breakpoints

| Device | Columns | Breakpoint |
|--------|---------|------------|
| Mobile | 1 | < 768px |
| Tablet | 2 | 768px - 1023px |
| Desktop | 3 | > 1024px |

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styles and animations
- **Bulma CSS Framework**: Responsive grid and components
- **Font Awesome**: Icons
- **Vanilla JavaScript**: Interactive functionality
- **Unsplash API**: High-quality placeholder images

## 📁 Project Structure

```
task 02(1)/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Enjoy** the responsive card gallery!

No build process or dependencies required - it's ready to use immediately.

## 🎨 Customization

### Adding New Cards
To add a new card, copy this structure and place it within the `.columns.is-multiline` container:

```html
<div class="column is-12-mobile is-6-tablet is-4-desktop">
    <div class="card custom-card">
        <div class="card-image">
            <figure class="image is-4by3">
                <img src="your-image-url" alt="Description">
            </figure>
        </div>
        <div class="card-content">
            <div class="media">
                <div class="media-content">
                    <p class="title is-4">Your Title</p>
                    <p class="subtitle is-6">Your Subtitle</p>
                </div>
            </div>
            <div class="content">
                <p>Your description text here.</p>
                <div class="tags">
                    <span class="tag is-primary">Tag 1</span>
                    <span class="tag is-info">Tag 2</span>
                </div>
            </div>
        </div>
        <footer class="card-footer">
            <a href="#" class="card-footer-item">
                <i class="fas fa-heart mr-2"></i>Like
            </a>
            <a href="#" class="card-footer-item">
                <i class="fas fa-share mr-2"></i>Share
            </a>
            <a href="#" class="card-footer-item">
                <i class="fas fa-bookmark mr-2"></i>Save
            </a>
        </footer>
    </div>
</div>
```

### Modifying Colors
Update the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #3273dc;
    --secondary-color: #f5f5f5;
    --accent-color: #ff3860;
}
```

### Changing Grid Layout
Modify the column classes to change the responsive behavior:

```html
<!-- 4 columns on desktop -->
<div class="column is-12-mobile is-6-tablet is-3-desktop">

<!-- 2 columns on desktop -->
<div class="column is-12-mobile is-6-tablet is-6-desktop">
```

## 🎯 Interactive Features

### Card Interactions
- **Click**: Shows card details in a notification
- **Hover**: Elevates card with shadow and scales image
- **Keyboard**: Navigate with Tab and activate with Enter/Space

### Footer Actions
- **Like**: Toggles heart icon with animation
- **Share**: Uses native sharing or copies to clipboard
- **Save**: Stores card data in localStorage

### Keyboard Shortcuts
- **Ctrl/Cmd + S**: Save all visible cards
- **Escape**: Close all notifications
- **Tab**: Navigate between cards
- **Enter/Space**: Activate selected card

## 📱 Mobile Features

- **Touch gestures**: Swipe detection for future enhancements
- **Responsive images**: Optimized loading for mobile networks
- **Touch-friendly buttons**: Large tap targets for easy interaction

## ♿ Accessibility

- **Keyboard navigation**: Full keyboard support
- **Screen reader friendly**: Semantic HTML and ARIA labels
- **Focus indicators**: Clear focus states for all interactive elements
- **Color contrast**: High contrast ratios for readability

## 🌐 Browser Support

- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Mobile browsers**: iOS Safari, Chrome Mobile
- **Progressive enhancement**: Graceful degradation for older browsers

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve this project.

## 📞 Support

If you have any questions or need help, please open an issue in the project repository.

---

**Built with ❤️ using Bulma CSS Framework** 