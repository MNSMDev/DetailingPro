// Edit this file, save, then refresh your browser.
window.business = {
  name: "Detailing Pro",
  whatsapp: "+230 5715 3288",
  address: "",
  // Fill both values to centre the map and enable driving directions.
  location: { latitude: null, longitude: null },
  facebook: "",
  tiktok: "",

  // Prices are in Mauritian rupees. Replace null with a number, e.g. 500.
  // Copy one entry to add another service. Images belong in assets/.
  services: [
    { name: "Exterior Wash", image: "foam.jpg", description: "A hand wash for the bodywork, glass and exterior trim.", price: null },
    { name: "Wheel Detail", image: "wheel.jpg", description: "Focused cleaning for wheel faces, spokes and tyres.", price: null },
    { name: "Full Detail", image: "detail.jpg", description: "Interior and exterior care tailored to your vehicle.", price: null }
  ],

  // Add confirmed offers here, e.g. { name: "Wash bundle", description: "What is included", price: 500 }.
  deals: [],

  // Example: { type: "video", src: "assets/wash.mp4", title: "Sunday hand wash" }
  work: [],
  // Existing customer quotes, shared with permission. New feedback also appears live.
  // Each entry has name, rating (1–5), and text.
  reviews: []
};
