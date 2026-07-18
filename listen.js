const Snoowrap = require('snoowrap');
require('dotenv').config();

// 1. Core Target Symptoms Matrix
const SYMPTOM_KEYWORDS = [
  'printer offline', 
  'printing blank pages', 
  'paper jam', 
  'faded text', 
  'grinding noise',
  'stuck in queue', 
  'driver error'
];

// 2. Establish live read-only stream to community channels
const reddit = new Snoowrap({
  userAgent: 'PrinterDiagnosticScript/1.0',
  clientId: process.env.REDDIT_CLIENT_ID || 'placeholder', 
  clientSecret: process.env.REDDIT_CLIENT_SECRET || 'placeholder',
  refreshToken: process.env.REDDIT_REFRESH_TOKEN || 'placeholder'
});

console.log("🚀 The Symptom Engine is active... Monitoring online forums for live issues.");

// 3. Automated Scanning Lifecycle Loop
setInterval(async () => {
  try {
    // Queries the 10 newest community submissions every cycle
    const submissions = await reddit.getNew('printers', { limit: 10 });
    
    submissions.forEach(post => {
      const postTitle = post.title.toLowerCase();
      const postBody = post.selftext.toLowerCase();
      
      // Match incoming strings against targeted customer problems
      const matchedSymptom = SYMPTOM_KEYWORDS.find(symptom => 
        postTitle.includes(symptom) || postBody.includes(symptom)
      );

      if (matchedSymptom) {
        console.log(`\n🚨 LIVE SYMPTOM MATCH CAPTURED: "${matchedSymptom.toUpperCase()}"`);
        console.log(`📌 Title: ${post.title}`);
        console.log(`🔗 Link to Post: https://reddit.com${post.permalink}`);
        
        console.log(`💡 AUTOMATED PITCH BLUEPRINT TO PASTE:`);
        console.log(`"Hey! Noticed your printer is throwing a '${matchedSymptom}' stall. Instead of wrestling with a 20-page manual, you can input your model into this interactive web triage tool to clear the signal path automatically: https://your-app-link.vercel.app/fix/ ... "`);
        console.log(`--------------------------------------------------`);
      }
    });
  } catch (error) {
    // Keeps execution clean during temporary connection timeouts
  }
}, 30000); // Evaluates feeds cleanly every 30 seconds
