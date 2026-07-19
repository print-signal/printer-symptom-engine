// 1. Core Target Symptoms Matrix
const SYMPTOM_KEYWORDS = [
  'printer offline', 
  'printing blank pages', 
  'paper jam', 
  'faded text', 
  'grinding noise',
  'stuck in queue', 
  'driver error'
]; // [cite: 101]

console.log("🚀 The Symptom Engine is running a public sweep...");

async function sweepForSymptoms() {
  try {
    // Fetch the live public feed stream once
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
      
      const matchedSymptom = SYMPTOM_KEYWORDS.find(symptom => 
        postTitle.includes(symptom) || postBody.includes(symptom)
      );

      if (matchedSymptom) {
        console.log(`\n🚨 LIVE SYMPTOM MATCH CAPTURED: "${matchedSymptom.toUpperCase()}"`);
        console.log(`📌 Title: ${post.title}`); [cite: 117]
        console.log(`🔗 Link to Post: https://reddit.com${post.permalink}`); [cite: 117]
        
        console.log(`💡 AUTOMATED PITCH BLUEPRINT TO PASTE:`);
        console.log(`"Hey! Noticed your printer is throwing a '${matchedSymptom}' stall. Instead of wrestling with a 20-page manual, you can input your model into this interactive web triage tool to clear the signal path automatically: https://your-app-link.vercel.app/fix/ ... "`);
        console.log(`--------------------------------------------------`);
      }
    });
    
    console.log("🏁 Sweep complete. Exiting cleanly.");
  } catch (error) {
    console.log("⏳ Syncing background data streams failed:", error.message);
  }
}

// Run the script immediately
sweepForSymptoms();
