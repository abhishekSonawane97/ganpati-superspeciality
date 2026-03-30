/* =====================================================================
   SKIN CONFIG — Change ONE variable to switch the entire site's look
   
   Available skins:
     'maroon-gold'     → Regal Deep Maroon & Antique Gold
     'arctic-clinic'   → Clinical Midnight Navy & Electric Teal
     'obsidian-luxe'   → Cinematic Dark Mode & Champagne Gold
   ===================================================================== */

window.ACTIVE_SKIN = 'arctic-clinic';
const ACTIVE_SKIN = window.ACTIVE_SKIN; // Keep the local reference for the rest of this file

// --- Auto-inject CSS files for the active skin ---
(function() {
  const skinBase = `css/skins/${ACTIVE_SKIN}`;
  
  // These are the core files every skin MUST have
  const cssFiles = [
    'style.css',
    'navbar.css',
    'footer.css'
  ];

  // Inject core styles immediately
  cssFiles.forEach(fileName => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${skinBase}/${fileName}`;
    document.head.appendChild(link);
  });

  // Inject page-specific styles based on current URL
  const path = window.location.pathname.toLowerCase();
  let pageName = 'home';
  
  if (path.includes('about')) pageName = 'about';
  else if (path.includes('services')) pageName = 'services';
  else if (path.includes('testimonials')) pageName = 'testimonials';
  else if (path.includes('contact')) pageName = 'contact';
  else if (path === '/' || path.endsWith('index.html')) pageName = 'home';
  
  const pageLink = document.createElement('link');
  pageLink.rel = 'stylesheet';
  pageLink.href = `${skinBase}/pages/${pageName}.css`;
  document.head.appendChild(pageLink);

  console.log(`🎨 Skin Engine: Active Skin [${ACTIVE_SKIN}] | Page [${pageName}]`);
})();
