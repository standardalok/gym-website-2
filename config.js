/* =======================================================================
   SITE CONFIG — edit THIS file to rebrand the whole site for a client.
   Every field here is injected into the page automatically by script.js
   via elements tagged data-cfg="path.to.field" (see index.html).
   ======================================================================= */
window.SITE_CONFIG = {
  business: {
    name: "Iron & Oak",
    fullName: "Iron & Oak Fitness Club",
    tagline: "Small Gym. Big Results.",
    founded: "2014",
    phone: "+1 (555) 123-4567",
    phoneHref: "+15551234567",
    email: "hello@ironandoak.fit",
    address: "24 Foundry Lane, Riverside District",
    hoursWeekday: "5:00 AM – 10:00 PM",
    hoursWeekend: "7:00 AM – 6:00 PM",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-0.14%2C51.50%2C-0.11%2C51.52&layer=mapnik",
    // Plain lat/lng used for the JSON-LD local-business schema (SEO / Google Maps)
    lat: 51.51,
    lng: -0.125,
  },
  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },
  // Where lead-form submissions go. Point this at a Formspree/Getform/n8n
  // webhook endpoint. Leave blank to fall back to a mailto: link.
  formEndpoint: "", // e.g. "https://formspree.io/f/xxxxxxx" or your n8n webhook URL
};
