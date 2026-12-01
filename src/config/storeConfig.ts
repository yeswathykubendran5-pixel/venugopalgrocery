// =====================================================================
// VENUGOPAL GROCERIES - STORE CONFIGURATION
// நீங்கள் கடை விவரங்கள், நேரம், போன் நம்பர் மாற்ற இந்த ஒரு இடத்தை மட்டும் மாற்றினால் போதும்!
// =====================================================================

export const STORE_CONFIG = {
  // 1. கடை பெயர் மற்றும் முகவரி
  shopName: 'VENUGOPAL GROCERIES',
  tagline: 'Your One-Stop Shop for Groceries & Stationery',
  address: 'Main Road, N. Pudupatti, Namakkal District, Tamil Nadu - 637020, India',
  
  // 2. போன் நம்பர் & WhatsApp நம்பர் (இங்கு மாற்றவும்)
  // Display Phone (வாடிக்கையாளர்களுக்கு தெரிய வேண்டிய வடிவம்)
  phoneDisplay: '+91 98765 43210',
  // WhatsApp Number (91 சேர்த்து இடைவெளி இல்லாமல் கொடுக்கவும்)
  whatsappNumber: '919876543210',

  // 3. கடை திறக்கும் நேரங்கள் (இங்கு மாற்றவும்)
  openingHours: {
    weekdays: '7:00 AM – 9:30 PM', // திங்கள் முதல் சனி
    sunday: '7:00 AM – 9:00 PM',   // ஞாயிற்றுக்கிழமை
    delivery: '8:00 AM – 8:00 PM', // டோர் டெலிவரி நேரம்
    dailySummary: '7:00 AM – 9:30 PM (Daily)'
  },

  // 4. Google Maps Search Query
  mapsQuery: 'N.+Pudupatti,+Namakkal,+Tamil+Nadu',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=N.%20Pudupatti,%20Namakkal,%20Tamil%20Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed'
}
