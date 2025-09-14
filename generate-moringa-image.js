const fs = require('fs');
const path = require('path');

// Generate a custom moringa hero image with flat-lay composition
async function generateMoringaHeroImage() {
  try {
    // Create a canvas-like SVG for the flat-lay composition
    const svgContent = `
<svg width="1200" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Gradient for natural sunlight effect -->
    <linearGradient id="sunlight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#f8f9fa;stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:#e9ecef;stop-opacity:0.6" />
    </linearGradient>
    
    <!-- Shadow gradient -->
    <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#000000;stop-opacity:0.05" />
      <stop offset="100%" style="stop-color:#000000;stop-opacity:0.15" />
    </radialGradient>
    
    <!-- Moringa leaf pattern -->
    <g id="moringaLeaf">
      <path d="M20,10 Q30,5 40,10 Q45,15 40,25 Q30,30 20,25 Q15,15 20,10 Z" 
            fill="#2d5016" opacity="0.9"/>
      <path d="M22,12 Q28,8 35,12 Q38,16 35,22 Q28,25 22,22 Q19,16 22,12 Z" 
            fill="#4a7c59" opacity="0.8"/>
      <line x1="20" y1="25" x2="40" y2="10" stroke="#1a3409" stroke-width="0.5" opacity="0.6"/>
    </g>
    
    <!-- Wooden spoon -->
    <g id="woodenSpoon">
      <ellipse cx="0" cy="0" rx="25" ry="15" fill="#8b4513" opacity="0.9"/>
      <rect x="-2" y="-40" width="4" height="40" fill="#a0522d" rx="2"/>
      <ellipse cx="0" cy="0" rx="20" ry="12" fill="#228b22" opacity="0.95"/>
    </g>
  </defs>
  
  <!-- White table background with sunlight -->
  <rect width="1200" height="600" fill="url(#sunlight)"/>
  
  <!-- Subtle shadows for depth -->
  <ellipse cx="300" cy="350" rx="80" ry="20" fill="url(#shadow)" opacity="0.3"/>
  <ellipse cx="600" cy="280" rx="60" ry="15" fill="url(#shadow)" opacity="0.2"/>
  <ellipse cx="800" cy="320" rx="70" ry="18" fill="url(#shadow)" opacity="0.25"/>
  
  <!-- Fresh moringa leaves scattered naturally -->
  <g transform="translate(200,300) rotate(-15)">
    <use href="#moringaLeaf" transform="scale(1.2)"/>
  </g>
  
  <g transform="translate(350,250) rotate(25)">
    <use href="#moringaLeaf" transform="scale(1.0)"/>
  </g>
  
  <g transform="translate(280,380) rotate(-45)">
    <use href="#moringaLeaf" transform="scale(0.8)"/>
  </g>
  
  <g transform="translate(420,320) rotate(60)">
    <use href="#moringaLeaf" transform="scale(1.1)"/>
  </g>
  
  <g transform="translate(150,280) rotate(10)">
    <use href="#moringaLeaf" transform="scale(0.9)"/>
  </g>
  
  <!-- Wooden spoon with moringa powder -->
  <g transform="translate(600,280) rotate(-20)">
    <use href="#woodenSpoon"/>
  </g>
  
  <!-- Additional scattered leaves for natural look -->
  <g transform="translate(750,300) rotate(35)">
    <use href="#moringaLeaf" transform="scale(0.7)"/>
  </g>
  
  <g transform="translate(850,250) rotate(-60)">
    <use href="#moringaLeaf" transform="scale(1.0)"/>
  </g>
  
  <g transform="translate(700,380) rotate(15)">
    <use href="#moringaLeaf" transform="scale(0.85)"/>
  </g>
  
  <!-- Soft sunlight rays -->
  <g opacity="0.1">
    <line x1="0" y1="0" x2="1200" y2="200" stroke="#ffd700" stroke-width="2"/>
    <line x1="0" y1="50" x2="1200" y2="250" stroke="#ffd700" stroke-width="1.5"/>
    <line x1="0" y1="100" x2="1200" y2="300" stroke="#ffd700" stroke-width="1"/>
  </g>
  
  <!-- Subtle texture overlay for natural feel -->
  <rect width="1200" height="600" fill="none" stroke="none" opacity="0.02" 
        style="mix-blend-mode: multiply; background: radial-gradient(circle, transparent 30%, rgba(0,0,0,0.05) 70%);"/>
</svg>`;

    // Ensure public/images directory exists
    const imagesDir = path.join(process.cwd(), 'public', 'images');
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }

    // Save the SVG file
    const svgPath = path.join(imagesDir, 'moringa-hero.svg');
    fs.writeFileSync(svgPath, svgContent);
    
    console.log('✅ Custom moringa hero image generated successfully!');
    console.log('📁 Saved to: public/images/moringa-hero.svg');
    
    return svgPath;
  } catch (error) {
    console.error('❌ Error generating moringa hero image:', error);
    throw error;
  }
}

// Run the image generation
generateMoringaHeroImage()
  .then(() => {
    console.log('🎨 Moringa hero image generation complete!');
  })
  .catch((error) => {
    console.error('Failed to generate image:', error);
  });
