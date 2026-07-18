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

console.log("🚀 The Symptom Engine is active... Monitoring online forums via public streams.");

// 2. Automated Scanning Lifecycle Loop using public RSS/JSON endpoints
setInterval(async () => {
  try {
    // Fetch the live public feed stream directly without needing any API logins
    const response = await fetch('https://www.reddit.com/r/printers/new.json?limit=10', {
      headers: { 'User-Agent': 'PrinterSymptomEngine/1.0 (Public Stream)' }
    });
    
    if (!response.ok) throw new Error(`HTTP stall: ${response.status}`);
    const data = await response.json();
    
    const submissions = data.data.children;
    
    submissions.forEach(item => {
      const post = item.data;
      const postTitle = (post.title || '').toLowerCase();
      const postBody = (post.selftext || '').toLowerCase();
      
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
    console.log("⏳ Syncing background data streams...");
  }
}, 30000); // Evaluates feeds cleanly every 30 seconds
