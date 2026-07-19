const { createClient } = require('@supabase/supabase-js');

// 1. Establish Secure Supabase Connection from Cloud Secrets
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Master Symptom Mapping Matrix
const BRANDS = ['HP', 'Canon', 'Epson', 'Brother', 'Xerox', 'Lexmark', 'Ricoh', 'Samsung', 'Kyocera'];
const SYMPTOMS = [
  { keyword: 'printer-offline', clearName: 'Printer Offline' },
  { keyword: 'printing-blank-pages', clearName: 'Printing Blank Pages' },
  { keyword: 'paper-jam', clearName: 'Paper Jam' },
  { keyword: 'faded-text', clearName: 'Faded Text' },
  { keyword: 'grinding-noise', clearName: 'Grinding Noise' },
  { keyword: 'stuck-in-queue', clearName: 'Stuck in Queue' },
  { keyword: 'driver-error', clearName: 'Driver Error' }
];

async function buildSeoPages() {
  console.log("🚀 Running Autonomous Programmatic SEO Cloud Matrix...");
  const generatedRoutes = [];
  
  // Matrix Loop: Generates highly specific long-tail target combinations automatically
  BRANDS.forEach(brand => {
    SYMPTOMS.forEach(symptom => {
      for (let i = 1; i <= 5; i++) {
        const modelNum = 2000 + i;
        const modelName = `${brand} OfficeMaster Pro ${modelNum}`;
        const targetSlug = `${brand}-${modelName}-${symptom.keyword}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        // Define smart fixes automatically depending on the keyword path
        let dynamicFix = `Verify internal paper trays are aligned, clear dust near sensors, and reboot the system.`;
        if (symptom.keyword.includes('offline')) dynamicFix = `Network alert. Check router assignments, restart print spooler service, and verify IP port setups.`;
        if (symptom.keyword.includes('blank')) dynamicFix = `Printhead calibration required. Remove ink modules, safely clear copper electronic pathways with dry micro-cloths, and align nozzles.`;

        generatedRoutes.push({
          brand: brand,
          model: modelName,
          error_code: symptom.clearName, // Overrides standard error code fields to adapt to symptom matching structure cleanly
          slug: targetSlug,
          short_fix: dynamicFix
        });
      }
    });
  });

  console.log(`📊 Pushing ${generatedRoutes.length} hyper-focused symptom structures to Supabase table...`);

  // 2. Safely synchronize data packets down using upsert rule constraints
  const { data, error } = await supabase
    .from('printer_issues')
    .upsert(generatedRoutes, { onConflict: 'slug' });

  if (error) {
    console.error("❌ Database sync failed details:", JSON.stringify(error, null, 2));
  } else {
    console.log(`✅ Autopilot success! Synced ${generatedRoutes.length} symptom pages into your live web application pipeline!`);
  }
}

buildSeoPages();
