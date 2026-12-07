/*
 * ============================================================================
 * UZHAVAN PROFIT METER (உழவன் லாப மீட்டர்) - Offline Vanilla JS Engine
 * ============================================================================
 *
 * README — HOW TO ADD NEW CROPS & IMAGES:
 * ----------------------------------------------------------------------------
 * 1. Prepare a clear photo of your crop (JPG or PNG, 4:3 landscape works best).
 * 2. Place the image inside the "images/" folder next to index.html
 *    (for example: images/watermelon.jpg).
 *    If an image file is missing, the website automatically shows the crop's
 *    emoji on a coloured card background.
 * 3. Add a new object to the CROPS array below with:
 *    - id: unique lowercase text id (e.g., "watermelon")
 *    - nameTa / nameEn: Tamil and English crop names
 *    - category: one of "cereals", "vegetables", "fruits", "cash", "pulses"
 *    - image: path like "images/watermelon.jpg"
 *    - emoji: large fallback emoji (e.g., "🍉")
 *    - fallbackBg: soft hex color for the emoji background
 *    - sample: sensible 1-acre defaults (landArea, seedCost, fertilizerCost,
 *              pesticideCost, labourCost, irrigationCost, machineryCost,
 *              otherCost, expectedYield, yieldUnit ("kg"|"quintal"), sellingPrice)
 *    - tips: { ta: [tip1, tip2, tip3], en: [tip1, tip2, tip3] }
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_LANG_KEY = "uzhavan_lang";
  const STORAGE_HISTORY_KEY = "uzhavan_history";
  const STORAGE_SESSION_KEY = "uzhavan_session_state";
  const STORAGE_VOICE_KEY = "uzhavan_voice";

  /* ------------------------------------------------------------------------
     1. BILINGUAL UI DICTIONARY (Tamil Default + English)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    ta: {
      appName: "உழவன் லாப மீட்டர்",
      toggleBtn: "English",
      skipToCrops: "பயிர் தேர்வுக்குச் செல்லவும்",
      heroKicker: "🌾 விவசாயிகளுக்கான எளிய செலவு & லாபக் கணக்கீடு",
      heroHeadline: "விதைக்கும் முன்பே உங்கள் லாபத்தை அறியுங்கள்",
      heroSubtitle:
        "பயிரைத் தேர்ந்தெடுத்து, செலவுகளையும் எதிர்பார்க்கும் மகசூலையும் உள்ளிட்டு உடனடியாக லாபம் அல்லது நஷ்டத்தை அறியுங்கள்.",
      startCalculating: "கணக்கிடத் தொடங்குங்கள்",
      cropGalleryTitle: "🌱 உங்கள் பயிரைத் தேர்ந்தெடுக்கவும்",
      cropGallerySubtitle: "கணக்கீட்டைத் தொடங்க கீழே உள்ள பயிர் அட்டையைத் தட்டவும்",
      searchLabel: "பயிர் தேடல்",
      searchPlaceholder: "பயிர் பெயரைத் தேடுங்கள் (எ.கா: நெல், Paddy)...",
      catAll: "அனைத்தும்",
      catCereals: "தானியங்கள்",
      catVegetables: "காய்கறிகள்",
      catFruits: "பழங்கள்",
      catCash: "பணப்பயிர்கள்",
      catPulses: "பயறு வகைகள்",
      selectCrop: "தேர்ந்தெடு",
      selectedCropBtn: "✓ தேர்ந்தெடுக்கப்பட்டது",
      noCropsFound: "உங்கள் தேடலுக்குப் பொருந்தும் பயிர் இல்லை.",
      showAllCrops: "அனைத்து பயிர்களையும் காட்டு",
      selectedCropLabel: "தேர்ந்தெடுக்கப்பட்ட பயிர்",
      selectedCropSub:
        "மாதிரி மதிப்புகள் முன்பே நிரப்பப்பட்டுள்ளன — உங்கள் அளவுகளுக்கு ஏற்ப மாற்றலாம்.",
      changeCrop: "பயிரை மாற்று",
      landYieldHeading: "🌱 நிலம் மற்றும் எதிர்பார்க்கும் மகசூல்",
      labelLandArea: "நிலத்தின் பரப்பளவு (ஏக்கர்)",
      labelExpectedYield: "எதிர்பார்க்கும் மகசூல் (ஒரு ஏக்கருக்கு)",
      unitKg: "கிலோ (kg)",
      unitQuintal: "குவிண்டால் (Quintal)",
      sellingPriceKg: "விற்பனை விலை (₹ / கிலோ)",
      sellingPriceQuintal: "விற்பனை விலை (₹ / குவிண்டால்)",
      expensesHeading: "🧾 சாகுபடி செலவுகள் (மொத்த நிலத்திற்கு ₹)",
      labelSeedCost: "விதை செலவு (₹)",
      labelFertilizerCost: "உரம் செலவு (₹)",
      labelPesticideCost: "பூச்சிக்கொல்லி செலவு (₹)",
      labelLabourCost: "கூலி ஆட்கள் செலவு (₹)",
      labelIrrigationCost: "நீர்ப்பாசன செலவு (₹)",
      labelMachineryCost: "டிராக்டர் / இயந்திர செலவு (₹)",
      labelOtherCost: "மற்ற செலவுகள் (₹)",
      calculateProfit: "லாபத்தைக் கணக்கிடு",
      loadSample: "மாதிரி மதிப்புகள்",
      resetBtn: "மீட்டமை",
      negativeError: "தயவுசெய்து எதிர்மறை (மைனஸ்) எண்களை உள்ளிட வேண்டாம்.",
      zeroAreaError: "நிலத்தின் பரப்பளவு 0-ஐ விட அதிகமாக இருக்க வேண்டும்.",
      resultTitle: "📊 உங்கள் லாப கணக்கீடு முடிவு",
      profitMeterTitle: "⏱️ லாப மீட்டர்",
      gaugeLoss: "நஷ்டம்",
      gaugeBreakEven: "சமநிலை",
      gaugeProfit: "லாபம்",
      statusProfit: "நிகர லாபம்",
      statusLoss: "நிகர நஷ்டம்",
      statusEven: "சமநிலை",
      verdictGoodProfit: "நல்ல லாபம்! 🎉 உங்கள் சாகுபடி லாபகரமாக உள்ளது.",
      verdictSmallProfit: "சிறிய லாபம் கிடைக்கிறது! 🌱 செலவுகளைச் சற்று குறைத்தால் இன்னும் அதிக லாபம் பெறலாம்.",
      verdictBreakEven: "சமநிலை ⚖️ — லாபமும் இல்லை, நஷ்டமும் இல்லை.",
      verdictLoss: "நஷ்டம் ஏற்படுகிறது. ⚠️ செலவுகளைக் குறைக்கவோ அல்லது நல்ல விலை கிடைக்கும் நேரத்தில் விற்கவோ முயற்சிக்கவும்.",
      metricTotalCost: "மொத்த செலவு",
      metricTotalRevenue: "மொத்த வருமானம்",
      metricNetProfit: "நிகர லாபம் / நஷ்டம்",
      metricProfitPerAcre: "ஒரு ஏக்கர் லாபம்",
      metricRoi: "லாப சதவீதம் (ROI)",
      metricBreakEven: "சமநிலை விலை",
      whatIfTitle: '🎚️ விலை மாறினால் என்ன ஆகும்? ("What If?")',
      whatIfSubtitle:
        "விற்பனை விலையை நகர்த்தி உங்கள் லாபம் எவ்வாறு மாறுகிறது என்பதை நேரடியாகப் பாருங்கள்",
      whatIfOriginal: "அசல் விலை",
      whatIfGain: "கூடுதல் லாபம்",
      whatIfDrop: "குறைவு",
      costBreakdownTitle: "🥧 செலவு விவர வரைபடம்",
      noCostChartMsg: "செலவுகள் ₹0 என உள்ளதால் வரைபடம் இல்லை.",
      saveCalculation: "இந்தக் கணக்கீட்டைச் சேமி",
      printPdf: "அச்சிடு / PDF",
      shareWhatsapp: "WhatsApp-ல் பகிர்",
      savedSuccess: "கணக்கீடு வெற்றிகரமாக சேமிக்கப்பட்டது!",
      tipsTitle: "💡 இந்தப் பயிருக்கான முக்கிய விவசாய குறிப்புகள்",
      historyTitle: "🗂️ சேமிக்கப்பட்ட கணக்கீடுகள்",
      clearAll: "அனைத்தையும் அழி",
      historyEmpty:
        "இன்னும் எந்தக் கணக்கீடும் சேமிக்கப்படவில்லை. கணக்கிட்ட பிறகு 'சேமி' பொத்தானை அழுத்தவும்.",
      loadBtn: "ஏற்று",
      deleteBtn: "நீக்கு",
      acreShort: "ஏக்கர்",
      footerTitle: "🌾 உழவன் லாப மீட்டர் — விவசாயிகளுக்காக உருவாக்கப்பட்டது",
      footerNote:
        "இணையம் இல்லாமலும் செயல்படும் · உங்கள் தரவு உங்கள் மொபைலில் மட்டுமே பாதுகாப்பாக சேமிக்கப்படும்",
      footerContact:
        "உதவி மற்றும் ஆலோசனைகளுக்கு: உழவர் உதவி மையம் · வேளாண்மைத் தகவல் பிரிவு",
      unitShortKg: "கிலோ",
      unitShortQuintal: "குவிண்டால்",
      chartTotalLabel: "மொத்தம்",
      voiceLabelOn: "குரல்",
      voiceLabelOff: "அமைதி",
      voiceTurnedOn: "குரல் உதவி இயக்கப்பட்டது",
      voiceTurnedOff: "குரல் உதவி நிறுத்தப்பட்டது",
      voiceLangSwitched: "தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது",
      voiceCategoryPrefix: "வகை",
      voiceCropSelected: "தேர்ந்தெடுக்கப்பட்டது",
      voiceSearchHint: "பயிர் தேடல் பெட்டி. பயிர் பெயரை உள்ளிடவும்",
      voiceClearSearch: "தேடலை அழி",
      voiceYieldUnit: "மகசூல் அளவு அலகு",
      voiceSliderHint: "விற்பனை விலை ஸ்லைடர்",
      voiceDecreasePrice: "விற்பனை விலையைக் குறை",
      voiceIncreasePrice: "விற்பனை விலையை உயர்த்து",
      voiceRupees: "ரூபாய்",
      voicePercent: "சதவீதம்",
      voicePer: "ஒரு",
      voiceValue: "தற்போதைய மதிப்பு",
    },
    en: {
      appName: "UZHAVAN PROFIT METER",
      toggleBtn: "தமிழ்",
      skipToCrops: "Skip to crop selection",
      heroKicker: "🌾 Simple Farm Cost & Profit Calculator",
      heroHeadline: "Know your profit before you sow",
      heroSubtitle:
        "Choose your crop, enter your farming costs and expected harvest, and immediately see your profit or loss.",
      startCalculating: "Start Calculating",
      cropGalleryTitle: "🌱 Choose Your Crop",
      cropGallerySubtitle: "Tap any crop picture card below to open the calculator",
      searchLabel: "Search crops",
      searchPlaceholder: "Search crop name (e.g., Paddy, நெல், Tomato)...",
      catAll: "All",
      catCereals: "Cereals",
      catVegetables: "Vegetables",
      catFruits: "Fruits",
      catCash: "Cash Crops",
      catPulses: "Pulses",
      selectCrop: "Select",
      selectedCropBtn: "✓ Selected",
      noCropsFound: "No crops matched your search.",
      showAllCrops: "Show All Crops",
      selectedCropLabel: "Selected Crop",
      selectedCropSub:
        "Sample values are pre-filled so you can test right away — adjust them to match your farm.",
      changeCrop: "Change Crop",
      landYieldHeading: "🌱 Land Area & Expected Yield",
      labelLandArea: "Land Area (Acres)",
      labelExpectedYield: "Expected Yield (per acre)",
      unitKg: "Kilograms (kg)",
      unitQuintal: "Quintals",
      sellingPriceKg: "Selling Price (₹ / kg)",
      sellingPriceQuintal: "Selling Price (₹ / quintal)",
      expensesHeading: "🧾 Farming Expenses (Total for your land in ₹)",
      labelSeedCost: "Seed Cost (₹)",
      labelFertilizerCost: "Fertilizer Cost (₹)",
      labelPesticideCost: "Pesticide Cost (₹)",
      labelLabourCost: "Labour Cost (₹)",
      labelIrrigationCost: "Irrigation / Water Cost (₹)",
      labelMachineryCost: "Machinery / Tractor Cost (₹)",
      labelOtherCost: "Other Expenses (₹)",
      calculateProfit: "Calculate Profit",
      loadSample: "Sample Values",
      resetBtn: "Reset",
      negativeError: "Please enter 0 or positive numbers only (no minus values).",
      zeroAreaError: "Land area must be greater than 0 acres.",
      resultTitle: "📊 Your Profit Calculation Result",
      profitMeterTitle: "⏱️ Profit Meter",
      gaugeLoss: "Loss",
      gaugeBreakEven: "Break-even",
      gaugeProfit: "Profit",
      statusProfit: "Net Profit",
      statusLoss: "Net Loss",
      statusEven: "Break-even",
      verdictGoodProfit: "Good profit! 🎉 Your crop plan looks profitable.",
      verdictSmallProfit:
        "Small profit! 🌱 Reducing input costs slightly can improve your margin.",
      verdictBreakEven: "Break-even ⚖️ — Neither profit nor loss.",
      verdictLoss:
        "You are in loss. ⚠️ Try reducing costs or waiting for a better market price.",
      metricTotalCost: "Total Cost",
      metricTotalRevenue: "Total Revenue",
      metricNetProfit: "Net Profit / Loss",
      metricProfitPerAcre: "Profit per Acre",
      metricRoi: "Profit Percentage (ROI)",
      metricBreakEven: "Break-even Price",
      whatIfTitle: '🎚️ "What if?" Selling Price Simulator',
      whatIfSubtitle: "Slide the selling price up or down to watch your profit update live",
      whatIfOriginal: "Original price",
      whatIfGain: "extra profit",
      whatIfDrop: "change",
      costBreakdownTitle: "🥧 Cost Breakdown Chart",
      noCostChartMsg: "Enter expenses above ₹0 to view the cost breakdown chart.",
      saveCalculation: "Save this calculation",
      printPdf: "Print / Download as PDF",
      shareWhatsapp: "Share on WhatsApp",
      savedSuccess: "Calculation saved to your phone!",
      tipsTitle: "💡 3 Key Farming Tips for This Crop",
      historyTitle: "🗂️ Saved Past Calculations",
      clearAll: "Clear All",
      historyEmpty:
        "No saved calculations yet. After calculating, tap 'Save this calculation' to keep a record.",
      loadBtn: "Load",
      deleteBtn: "Delete",
      acreShort: "acres",
      footerTitle: "🌾 Uzhavan Profit Meter — Built for Farmers",
      footerNote:
        "Works completely offline · All calculations are stored privately on your own device",
      footerContact: "Farmer Support & Guidance · Agricultural Information Desk",
      unitShortKg: "kg",
      unitShortQuintal: "quintal",
      chartTotalLabel: "Total",
      voiceLabelOn: "Voice",
      voiceLabelOff: "Muted",
      voiceTurnedOn: "Voice guidance turned on",
      voiceTurnedOff: "Voice guidance turned off",
      voiceLangSwitched: "English language selected",
      voiceCategoryPrefix: "Category",
      voiceCropSelected: "selected",
      voiceSearchHint: "Search crops box. Type a crop name",
      voiceClearSearch: "Clear search",
      voiceYieldUnit: "Yield unit",
      voiceSliderHint: "Selling price slider",
      voiceDecreasePrice: "Decrease selling price",
      voiceIncreasePrice: "Increase selling price",
      voiceRupees: "rupees",
      voicePercent: "percent",
      voicePer: "per",
      voiceValue: "current value",
    },
  };

  /* ------------------------------------------------------------------------
     2. CROP DATABASE (All 15 Required Crops + Sample Costs & Tips)
     ------------------------------------------------------------------------ */
  const CROPS = [
    {
      id: "paddy",
      nameTa: "நெல்",
      nameEn: "Paddy",
      category: "cereals",
      image: "images/paddy.jpg",
      emoji: "🌾",
      fallbackBg: "#E8F5E9",
      sample: {
        landArea: 1,
        seedCost: 2200,
        fertilizerCost: 5500,
        pesticideCost: 2000,
        labourCost: 11000,
        irrigationCost: 2500,
        machineryCost: 5500,
        otherCost: 1300,
        expectedYield: 2400,
        yieldUnit: "kg",
        sellingPrice: 23,
      },
      tips: {
        ta: [
          "சான்று பெற்ற தரமான விதைகளைப் பயன்படுத்தி விதை நேர்த்தி செய்தால் மகசூல் 10–15% உயரும்.",
          "தழைச்சத்து உரத்தை ஒரே நேரத்தில் போடாமல் 3–4 தவணைகளாகப் பிரித்து இடவும்.",
          "வயலில் தேவைக்கேற்ப 2–5 செ.மீ அளவு மட்டுமே நீர் நிறுத்தி நீரைச் சிக்கனப்படுத்தவும்.",
        ],
        en: [
          "Use certified quality seeds with seed treatment to boost yield by 10–15%.",
          "Split nitrogen fertilizer into 3–4 doses instead of applying all at once.",
          "Maintain only 2–5 cm of standing water when needed to save irrigation cost.",
        ],
      },
    },
    {
      id: "sugarcane",
      nameTa: "கரும்பு",
      nameEn: "Sugarcane",
      category: "cash",
      image: "images/sugarcane.jpg",
      emoji: "🎋",
      fallbackBg: "#F1F8E9",
      sample: {
        landArea: 1,
        seedCost: 9000,
        fertilizerCost: 12000,
        pesticideCost: 3500,
        labourCost: 22000,
        irrigationCost: 6000,
        machineryCost: 8500,
        otherCost: 4000,
        expectedYield: 420,
        yieldUnit: "quintal",
        sellingPrice: 315,
      },
      tips: {
        ta: [
          "இடைவெளி அதிகம் கொண்ட பார் நடவு மற்றும் சொட்டு நீர்ப்பாசனம் மூலம் உரச் செலவைக் குறைக்கலாம்.",
          "ஆரம்பக் கட்டத்தில் உளுந்து அல்லது பாசிப்பயறு ஊடுபயிராகப் பயிரிட்டால் கூடுதல் வருமானம் கிடைக்கும்.",
          "சரியான முதிர்ச்சி நேரத்தில் அறுவடை செய்தால் எடை மற்றும் சர்க்கரை அளவு அதிகமாக இருக்கும்.",
        ],
        en: [
          "Adopt wide-row planting with drip irrigation to cut water and fertilizer expenses.",
          "Grow black gram or green gram as an intercrop in early months for extra income.",
          "Harvest at full maturity to get higher cane weight and better mill recovery.",
        ],
      },
    },
    {
      id: "groundnut",
      nameTa: "நிலக்கடலை",
      nameEn: "Groundnut",
      category: "cash",
      image: "images/groundnut.jpg",
      emoji: "🥜",
      fallbackBg: "#FFF3E0",
      sample: {
        landArea: 1,
        seedCost: 5500,
        fertilizerCost: 3200,
        pesticideCost: 1800,
        labourCost: 9500,
        irrigationCost: 2000,
        machineryCost: 3500,
        otherCost: 1500,
        expectedYield: 950,
        yieldUnit: "kg",
        sellingPrice: 68,
      },
      tips: {
        ta: [
          "பூக்கும் மற்றும் காய் பிடிக்கும் பருவத்தில் ஜிப்சம் இட்டால் பருப்பு திரட்சியாகப் பிடிக்கும்.",
          "மண்ணில் ஈரப்பதம் குறையாமல் பார்த்துக்கொள்வது விழுது இறங்க மிகவும் அவசியம்.",
          "அறுவடைக்குப் பின் நன்கு உலர்த்தி ஈரப்பதம் குறைந்த பின் விற்பனை செய்தால் நல்ல விலை கிடைக்கும்.",
        ],
        en: [
          "Apply gypsum at flowering stage for well-filled pods and higher oil content.",
          "Keep soil moist during pegging and pod formation so pegs penetrate easily.",
          "Dry pods thoroughly after harvest before selling to avoid price deductions.",
        ],
      },
    },
    {
      id: "cotton",
      nameTa: "பருத்தி",
      nameEn: "Cotton",
      category: "cash",
      image: "images/cotton.jpg",
      emoji: "☁️",
      fallbackBg: "#ECEFF1",
      sample: {
        landArea: 1,
        seedCost: 2200,
        fertilizerCost: 5800,
        pesticideCost: 4800,
        labourCost: 12000,
        irrigationCost: 2500,
        machineryCost: 4000,
        otherCost: 1700,
        expectedYield: 9,
        yieldUnit: "quintal",
        sellingPrice: 7200,
      },
      tips: {
        ta: [
          "இனக்கவர்ச்சிப் பொறிகளை வைத்து காய்ப்புழுத் தாக்குதலை முன்கூட்டியே கண்டறிந்து மருந்து செலவைக் குறைக்கலாம்.",
          "அதிகப்படியான தழைச்சத்து உரத்தைத் தவிர்த்தால் சாறு உறிஞ்சும் பூச்சிகள் குறையும்.",
          "நன்கு வெடித்த சுத்தமான பருத்தியைத் தனித்தனியே எடுத்தால் சந்தையில் உயர்ந்த விலை கிடைக்கும்.",
        ],
        en: [
          "Use pheromone traps to monitor bollworms early and avoid unnecessary sprays.",
          "Avoid excess nitrogen fertilizer, which attracts sucking pests.",
          "Pick clean, fully burst cotton separately from stained lint for top market rates.",
        ],
      },
    },
    {
      id: "maize",
      nameTa: "மக்காச்சோளம்",
      nameEn: "Maize",
      category: "cereals",
      image: "images/maize.jpg",
      emoji: "🌽",
      fallbackBg: "#FFF8E1",
      sample: {
        landArea: 1,
        seedCost: 2400,
        fertilizerCost: 4800,
        pesticideCost: 2200,
        labourCost: 7000,
        irrigationCost: 2200,
        machineryCost: 4200,
        otherCost: 1200,
        expectedYield: 2600,
        yieldUnit: "kg",
        sellingPrice: 22,
      },
      tips: {
        ta: [
          "படைப்புழுத் தாக்குதலைத் தடுக்க விதைத்த 15–20 நாட்களில் வயலை அடிக்கடி கண்காணிக்கவும்.",
          "பூக்கும் மற்றும் மணி பிடிக்கும் பருவங்களில் நீர் தட்டுப்பாடு ஏற்படாமல் பார்த்துக்கொள்ளவும்.",
          "கதிர்களை நன்கு காயவைத்து 12% ஈரப்பதத்திற்குக் கீழ் சேமித்தால் பூஞ்சணம் வராது.",
        ],
        en: [
          "Scout the field 15–20 days after sowing to catch fall armyworm early.",
          "Ensure steady moisture during tasseling and grain-filling stages.",
          "Dry cobs well below 12% moisture before bagging to prevent fungal spoilage.",
        ],
      },
    },
    {
      id: "banana",
      nameTa: "வாழை",
      nameEn: "Banana",
      category: "fruits",
      image: "images/banana.jpg",
      emoji: "🍌",
      fallbackBg: "#FFFDE7",
      sample: {
        landArea: 1,
        seedCost: 14000,
        fertilizerCost: 18000,
        pesticideCost: 5000,
        labourCost: 25000,
        irrigationCost: 7000,
        machineryCost: 7500,
        otherCost: 6500,
        expectedYield: 14000,
        yieldUnit: "kg",
        sellingPrice: 14,
      },
      tips: {
        ta: [
          "நோயற்ற திசு வளர்ப்புக் கன்றுகளைத் தேர்ந்தெடுத்தால் ஒரே நேரத்தில் அறுவடை செய்யலாம்.",
          "வாழைக் குலை வெளிவந்த பிறகு ஆண் பூவை அகற்றி பழங்களைப் பையால் மூடினால் தரம் உயரும்.",
          "காற்று அதிகம் உள்ள பகுதிகளில் கம்புகள் கொண்டு முட்டுக் கொடுத்து மரத்தைக் காக்கவும்.",
        ],
        en: [
          "Plant disease-free tissue culture suckers for uniform bunch maturity.",
          "Remove the male bud after fruit set and cover bunches for spotless skin.",
          "Support tall plants with bamboo or wooden poles before windy seasons.",
        ],
      },
    },
    {
      id: "turmeric",
      nameTa: "மஞ்சள்",
      nameEn: "Turmeric",
      category: "cash",
      image: "images/turmeric.jpg",
      emoji: "🟡",
      fallbackBg: "#FFF8E1",
      sample: {
        landArea: 1,
        seedCost: 18000,
        fertilizerCost: 13000,
        pesticideCost: 4500,
        labourCost: 24000,
        irrigationCost: 5500,
        machineryCost: 7000,
        otherCost: 5000,
        expectedYield: 22,
        yieldUnit: "quintal",
        sellingPrice: 9500,
      },
      tips: {
        ta: [
          "விதைக் கிழங்குகளைப் பூஞ்சணக் கொல்லியில் நனைத்து விதை நேர்த்தி செய்தால் கிழங்கு அழுகல் வராது.",
          "களை மற்றும் ஈரப்பதம் கட்டுப்படுத்த இலை தழைகளைக் கொண்டு மூடாக்கு இடவும்.",
          "வேகவைத்து நன்கு பாலிஷ் செய்தால் ஈரோடு / சேலம் சந்தைகளில் சிறந்த விலை கிடைக்கும்.",
        ],
        en: [
          "Treat seed rhizomes before planting to prevent rhizome rot disease.",
          "Apply organic leaf mulch to conserve soil moisture and suppress weeds.",
          "Proper curing, drying, and polishing brings significantly higher market prices.",
        ],
      },
    },
    {
      id: "tomato",
      nameTa: "தக்காளி",
      nameEn: "Tomato",
      category: "vegetables",
      image: "images/tomato.jpg",
      emoji: "🍅",
      fallbackBg: "#FFEBEE",
      sample: {
        landArea: 1,
        seedCost: 3500,
        fertilizerCost: 9000,
        pesticideCost: 6500,
        labourCost: 16000,
        irrigationCost: 4000,
        machineryCost: 4500,
        otherCost: 4500,
        expectedYield: 11000,
        yieldUnit: "kg",
        sellingPrice: 15,
      },
      tips: {
        ta: [
          "கம்பி மற்றும் குச்சிப் பந்தல் அமைத்தால் பழங்கள் மண்ணில் படாமல் கெடாது, மகசூலும் கூடும்.",
          "கால்சியம் மற்றும் போரான் நுண்ணூட்டம் தெளித்தால் பழம் வெடிப்பதைத் தவிர்க்கலாம்.",
          "பழங்களை அளவு வாரியாகத் தரம் பிரித்து விற்பனை செய்தால் கூடுதல் விலை கிடைக்கும்.",
        ],
        en: [
          "Stake plants with bamboo and wire to prevent fruit rot and double harvest quality.",
          "Spray calcium and boron micronutrients to avoid fruit cracking.",
          "Grade tomatoes by size and ripeness before sending to market for better rates.",
        ],
      },
    },
    {
      id: "onion",
      nameTa: "வெங்காயம்",
      nameEn: "Onion",
      category: "vegetables",
      image: "images/onion.jpg",
      emoji: "🧅",
      fallbackBg: "#F3E5F5",
      sample: {
        landArea: 1,
        seedCost: 6000,
        fertilizerCost: 6500,
        pesticideCost: 3500,
        labourCost: 14000,
        irrigationCost: 3000,
        machineryCost: 4000,
        otherCost: 3000,
        expectedYield: 6500,
        yieldUnit: "kg",
        sellingPrice: 22,
      },
      tips: {
        ta: [
          "அறுவடைக்கு 10–15 நாட்களுக்கு முன்பு நீர்ப்பாசனத்தை நிறுத்தினால் வெங்காயம் நீண்ட நாள் கெடாமல் இருக்கும்.",
          "பூக்கும் தண்டுகள் வந்தால் உடனே ஒடித்து விட்டால் கிழங்கின் எடை கூடும்.",
          "நிழலில் காற்றோட்டமாக 5–7 நாட்கள் உலர்த்தி சேமித்தால் நல்ல விலை வரும் வரை வைத்திருக்கலாம்.",
        ],
        en: [
          "Stop irrigation 10–15 days before harvest to improve bulb storage life.",
          "Pinch out early flower stalks so nutrients go directly into bulb weight.",
          "Cure harvested onions in shade for 5–7 days before storing or selling.",
        ],
      },
    },
    {
      id: "chilli",
      nameTa: "மிளகாய்",
      nameEn: "Chilli",
      category: "vegetables",
      image: "images/chilli.jpg",
      emoji: "🌶️",
      fallbackBg: "#FFEBEE",
      sample: {
        landArea: 1,
        seedCost: 4000,
        fertilizerCost: 8500,
        pesticideCost: 6500,
        labourCost: 18000,
        irrigationCost: 3500,
        machineryCost: 4500,
        otherCost: 3000,
        expectedYield: 1800,
        yieldUnit: "kg",
        sellingPrice: 115,
      },
      tips: {
        ta: [
          "இலை சுருட்டல் நோயைத் தடுக்க மஞ்சள் மற்றும் நீல ஒட்டுப் பொறிகளை ஏக்கருக்கு 10–12 வைக்கவும்.",
          "வடிகால் வசதி இல்லாத நிலத்தில் நீர் தேங்காமல் பார்த்துக்கொள்ளுங்கள்.",
          "நன்கு பழுத்த சிவப்புப் பழங்களைப் பறித்து சுத்தமான பாயில் உலர்த்தினால் உயர்தர விலை கிடைக்கும்.",
        ],
        en: [
          "Install yellow and blue sticky traps to control thrips and leaf curl virus.",
          "Ensure good drainage because waterlogging quickly causes root wilt.",
          "Dry ripe red chillies on clean tarpaulins to keep bright color and top grade.",
        ],
      },
    },
    {
      id: "brinjal",
      nameTa: "கத்திரிக்காய்",
      nameEn: "Brinjal",
      category: "vegetables",
      image: "images/brinjal.jpg",
      emoji: "🍆",
      fallbackBg: "#EDE7F6",
      sample: {
        landArea: 1,
        seedCost: 2500,
        fertilizerCost: 7500,
        pesticideCost: 5500,
        labourCost: 16000,
        irrigationCost: 3500,
        machineryCost: 4000,
        otherCost: 2500,
        expectedYield: 9500,
        yieldUnit: "kg",
        sellingPrice: 16,
      },
      tips: {
        ta: [
          "தண்டு மற்றும் காய் துளைப்பான் புழுக்களைக் கட்டுப்படுத்த பாதிக்கப்பட்ட நுனிகளை உடனே அகற்றவும்.",
          "சொட்டு நீர்ப்பாசனத்தில் உரமிட்டால் செடிகள் தொடர்ச்சியாக 5–6 மாதங்கள் காய்க்கும்.",
          "இளங்காய்களாக 3–4 நாட்களுக்கு ஒரு முறை பறித்தால் புதிய பூக்கள் அதிகமாகப் பூக்கும்.",
        ],
        en: [
          "Prune and destroy shoot-borer affected tips immediately to stop spread.",
          "Fertigation via drip irrigation supports steady harvests for 5–6 months.",
          "Harvest tender fruits every 3–4 days to stimulate fresh flowering.",
        ],
      },
    },
    {
      id: "coconut",
      nameTa: "தென்னை",
      nameEn: "Coconut",
      category: "fruits",
      image: "images/coconut.jpg",
      emoji: "🥥",
      fallbackBg: "#EFEBE9",
      sample: {
        landArea: 1,
        seedCost: 1500,
        fertilizerCost: 8500,
        pesticideCost: 2500,
        labourCost: 11000,
        irrigationCost: 4500,
        machineryCost: 3000,
        otherCost: 2000,
        expectedYield: 5200,
        yieldUnit: "kg",
        sellingPrice: 28,
      },
      tips: {
        ta: [
          "தென்னை வட்டப்பாத்தியில் தேங்காய் மட்டைகளைப் புதைத்தால் மண்ணில் ஈரப்பதம் நீண்ட நாள் நிற்கும்.",
          "காண்டாமிருக வண்டுத் தாக்குதலைத் தடுக்க குருத்துப் பகுதியில் மணல் + வேப்பம் புண்ணாக்கு கலவை இடவும்.",
          "தென்னையில் வாழை, கோகோ அல்லது தீவனப் பயிர்களை ஊடுபயிராக இட்டு வருமானத்தை இரட்டிப்பாக்கலாம்.",
        ],
        en: [
          "Bury coconut husks in the basin around trees to conserve summer moisture.",
          "Fill leaf axils with sand and neem cake powder to deter rhinoceros beetle.",
          "Grow intercrops like banana or cocoa between palms to double acre income.",
        ],
      },
    },
    {
      id: "ragi",
      nameTa: "கேழ்வரகு",
      nameEn: "Ragi",
      category: "cereals",
      image: "images/ragi.jpg",
      emoji: "🌾",
      fallbackBg: "#EFEBE9",
      sample: {
        landArea: 1,
        seedCost: 900,
        fertilizerCost: 2400,
        pesticideCost: 900,
        labourCost: 6500,
        irrigationCost: 1200,
        machineryCost: 3000,
        otherCost: 1100,
        expectedYield: 1150,
        yieldUnit: "kg",
        sellingPrice: 38,
      },
      tips: {
        ta: [
          "நாற்றங்கால் முறையில் 18–20 நாள் நாற்றுகளை நடவு செய்தால் தூர் அதிகமாகப் பிடிக்கும்.",
          "மிகக் குறைந்த நீரிலும் நன்கு வளரும் சிறுதானியம் என்பதால் வறட்சிக்குச் சிறந்த பயிர்.",
          "சத்துமாவு மற்றும் நேரடி விற்பனை மூலம் சில்லறை விலையில் விற்றால் லாபம் 30% வரை உயரும்.",
        ],
        en: [
          "Transplant 18–20 day seedlings at proper spacing for vigorous tillering.",
          "Ragi thrives on minimal water, making it ideal for low-rainfall seasons.",
          "Cleaning and selling directly as millet grain or flour boosts margins up to 30%.",
        ],
      },
    },
    {
      id: "black-gram",
      nameTa: "உளுந்து",
      nameEn: "Black Gram",
      category: "pulses",
      image: "images/black-gram.jpg",
      emoji: "🫘",
      fallbackBg: "#EFEBE9",
      sample: {
        landArea: 1,
        seedCost: 1800,
        fertilizerCost: 2000,
        pesticideCost: 1500,
        labourCost: 5200,
        irrigationCost: 1000,
        machineryCost: 2500,
        otherCost: 1000,
        expectedYield: 450,
        yieldUnit: "kg",
        sellingPrice: 82,
      },
      tips: {
        ta: [
          "ரைசோபியம் நுண்ணுயிர் உரத்துடன் விதை நேர்த்தி செய்தால் தழைச்சத்து உரச் செலவு குறையும்.",
          "பூக்கும் பருவத்தில் டிஏபி (DAP) 2% கரைசல் தெளித்தால் பூ உதிர்வது குறைந்து காய்கள் பிடிக்கும்.",
          "மஞ்சள் தேமல் நோய் எதிர்ப்பு சக்தி கொண்ட ரகங்களைத் தேர்ந்தெடுத்துப் பயிரிடவும்.",
        ],
        en: [
          "Treat seeds with Rhizobium bio-fertilizer to reduce nitrogen fertilizer costs.",
          "Spray 2% DAP solution at flowering stage to prevent flower drop and boost pods.",
          "Choose Yellow Mosaic Virus resistant varieties for steady yields.",
        ],
      },
    },
    {
      id: "green-gram",
      nameTa: "பாசிப்பயறு",
      nameEn: "Green Gram",
      category: "pulses",
      image: "images/green-gram.jpg",
      emoji: "🫛",
      fallbackBg: "#E8F5E9",
      sample: {
        landArea: 1,
        seedCost: 1600,
        fertilizerCost: 1800,
        pesticideCost: 1400,
        labourCost: 5000,
        irrigationCost: 1000,
        machineryCost: 2400,
        otherCost: 800,
        expectedYield: 420,
        yieldUnit: "kg",
        sellingPrice: 85,
      },
      tips: {
        ta: [
          "65–70 நாட்களில் அறுவடைக்கு வருவதால் நெல் அறுவடைக்குப் பின் குறுகிய காலப் பயிராகப் பயிரிடலாம்.",
          "மண்ணில் தழைச்சத்தை இயற்கையாக நிலைநிறுத்தி அடுத்த பயிருக்கான உரச் செலவைக் குறைக்கும்.",
          "80% காய்கள் கறுப்பு நிறமாக மாறியதும் ஒரே நேரத்தில் அறுவடை செய்தால் பயறு சிதறாது.",
        ],
        en: [
          "Maturing in 65–70 days, it fits well right after paddy harvest as a catch crop.",
          "Naturally fixes atmospheric nitrogen, lowering fertilizer needs for the next crop.",
          "Harvest promptly when 80% of pods turn dark to avoid pod shattering losses.",
        ],
      },
    },
  ];

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE
     ------------------------------------------------------------------------ */
  let currentLang = loadLanguage();
  let selectedCategory = "all";
  let searchQuery = "";
  let selectedCropId = null;
  let lastCalculation = null; // Stores baseline form results + simulated price

  const CHART_COLORS = [
    "#2E7D32", // Seed
    "#F9A825", // Fertilizer
    "#D84315", // Pesticide
    "#6D4C41", // Labour
    "#0288D1", // Irrigation
    "#7B1FA2", // Machinery
    "#78909C", // Other
  ];

  /* ------------------------------------------------------------------------
     4. DOM ELEMENT REFERENCES
     ------------------------------------------------------------------------ */
  const els = {
    voiceToggle: document.getElementById("voice-toggle"),
    voiceToggleIcon: document.getElementById("voice-toggle-icon"),
    voiceToggleLabel: document.getElementById("voice-toggle-label"),
    langToggle: document.getElementById("lang-toggle"),
    langToggleLabel: document.getElementById("lang-toggle-label"),
    cropSearch: document.getElementById("crop-search"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    categoryFilters: document.getElementById("category-filters"),
    cropGrid: document.getElementById("crop-grid"),
    cropEmpty: document.getElementById("crop-empty"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),

    calculatorSection: document.getElementById("calculator-section"),
    selectedCropImg: document.getElementById("selected-crop-img"),
    selectedCropFallback: document.getElementById("selected-crop-fallback"),
    selectedCropEmoji: document.getElementById("selected-crop-emoji"),
    selectedCropName: document.getElementById("selected-crop-name"),
    selectedCropSub: document.getElementById("selected-crop-sub"),
    changeCropBtn: document.getElementById("change-crop-btn"),

    profitForm: document.getElementById("profit-form"),
    landArea: document.getElementById("landArea"),
    expectedYield: document.getElementById("expectedYield"),
    yieldUnit: document.getElementById("yieldUnit"),
    sellingPrice: document.getElementById("sellingPrice"),
    sellingPriceLabelText: document.getElementById("selling-price-label-text"),
    seedCost: document.getElementById("seedCost"),
    fertilizerCost: document.getElementById("fertilizerCost"),
    pesticideCost: document.getElementById("pesticideCost"),
    labourCost: document.getElementById("labourCost"),
    irrigationCost: document.getElementById("irrigationCost"),
    machineryCost: document.getElementById("machineryCost"),
    otherCost: document.getElementById("otherCost"),
    formError: document.getElementById("form-error"),
    loadSampleBtn: document.getElementById("load-sample-btn"),
    resetBtn: document.getElementById("reset-btn"),

    resultSection: document.getElementById("result-section"),
    printCropSummary: document.getElementById("print-crop-summary"),
    verdictBanner: document.getElementById("verdict-banner"),
    verdictIcon: document.getElementById("verdict-icon"),
    verdictText: document.getElementById("verdict-text"),
    gaugeNeedle: document.getElementById("gauge-needle"),
    meterStatusLabel: document.getElementById("meter-status-label"),
    gaugeNetProfit: document.getElementById("gauge-net-profit"),
    metricNetCard: document.getElementById("metric-net-card"),
    resTotalCost: document.getElementById("res-total-cost"),
    resTotalRevenue: document.getElementById("res-total-revenue"),
    resNetProfit: document.getElementById("res-net-profit"),
    resProfitAcre: document.getElementById("res-profit-acre"),
    resRoi: document.getElementById("res-roi"),
    resBreakEven: document.getElementById("res-breakeven"),

    whatIfSlider: document.getElementById("whatif-slider"),
    whatIfMinus: document.getElementById("whatif-minus"),
    whatIfPlus: document.getElementById("whatif-plus"),
    whatIfPriceDisplay: document.getElementById("whatif-price-display"),
    whatIfMinLabel: document.getElementById("whatif-min-label"),
    whatIfMaxLabel: document.getElementById("whatif-max-label"),
    whatIfDiffLabel: document.getElementById("whatif-diff-label"),

    costChart: document.getElementById("cost-chart"),
    costLegend: document.getElementById("cost-legend"),

    saveCalcBtn: document.getElementById("save-calc-btn"),
    printBtn: document.getElementById("print-btn"),
    whatsappShareBtn: document.getElementById("whatsapp-share-btn"),
    saveToast: document.getElementById("save-toast"),

    tipsSection: document.getElementById("tips-section"),
    tipsGrid: document.getElementById("tips-grid"),

    historyList: document.getElementById("history-list"),
    clearHistoryBtn: document.getElementById("clear-history-btn"),
  };

  /* ------------------------------------------------------------------------
     5. HELPER UTILITIES
     ------------------------------------------------------------------------ */
  function loadLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === "en" || saved === "ta" ? saved : "ta";
    } catch {
      return "ta";
    }
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  let voiceEnabled = loadVoicePreference();
  let availableVoices = [];
  let lastSpokenEl = null;
  let lastSpokenAt = 0;
  let speechDispatchTimer = null;
  let activeUtterance = null;

  function loadVoicePreference() {
    try {
      const saved = localStorage.getItem(STORAGE_VOICE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  }

  function saveVoicePreference(enabled) {
    try {
      localStorage.setItem(STORAGE_VOICE_KEY, enabled ? "true" : "false");
    } catch {
      // Ignore storage errors
    }
  }

  function updateVoiceButtonUI() {
    if (!els.voiceToggle) return;
    els.voiceToggle.classList.toggle("active", voiceEnabled);
    els.voiceToggle.setAttribute("aria-pressed", voiceEnabled ? "true" : "false");
    els.voiceToggleIcon.textContent = voiceEnabled ? "🔊" : "🔇";
    els.voiceToggleLabel.textContent = voiceEnabled ? t("voiceLabelOn") : t("voiceLabelOff");
  }

  function refreshVoices() {
    try {
      if ("speechSynthesis" in window) {
        availableVoices = window.speechSynthesis.getVoices() || [];
      }
    } catch {
      availableVoices = [];
    }
  }

  function normalizeVoiceLang(lang) {
    return (lang || "").replace(/_/g, "-").toLowerCase();
  }

  function findBestVoice(langCode, skipRemote) {
    refreshVoices();
    const list = skipRemote
      ? availableVoices.filter((v) => v.localService)
      : availableVoices;

    if (langCode === "ta") {
      const isTamil = (v) => {
        const nl = normalizeVoiceLang(v.lang);
        const nm = (v.name || "").toLowerCase();
        return nl === "ta" || nl.startsWith("ta-") || nm.includes("tamil") || nm.includes("தமிழ்");
      };
      const tamilVoices = list.filter(isTamil);
      if (!tamilVoices.length) return null;

      // If offline, prefer localService Tamil voices first
      const preferLocal = typeof navigator !== "undefined" && navigator.onLine === false;
      const scored = tamilVoices.slice().sort((a, b) => {
        const score = (v) => {
          let s = 0;
          const nl = normalizeVoiceLang(v.lang);
          if (nl === "ta-in") s += 10;
          if (preferLocal && v.localService) s += 5;
          if (!preferLocal && !v.localService) s += 2;
          return s;
        };
        return score(b) - score(a);
      });
      return scored[0];
    }

    const englishVoices = list.filter((v) => {
      const nl = normalizeVoiceLang(v.lang);
      return nl === "en" || nl.startsWith("en-");
    });
    if (!englishVoices.length) return null;

    return (
      englishVoices.find((v) => normalizeVoiceLang(v.lang) === "en-in") ||
      englishVoices.find((v) => normalizeVoiceLang(v.lang) === "en-gb") ||
      englishVoices.find((v) => normalizeVoiceLang(v.lang) === "en-us") ||
      englishVoices[0]
    );
  }

  function tamilIntToWords(num) {
    const ones = [
      "பூஜ்யம்",
      "ஒன்று",
      "இரண்டு",
      "மூன்று",
      "நான்கு",
      "ஐந்து",
      "ஆறு",
      "ஏழு",
      "எட்டு",
      "ஒன்பது",
      "பத்து",
      "பதினொன்று",
      "பன்னிரண்டு",
      "பதிமூன்று",
      "பதினான்கு",
      "பதினைந்து",
      "பதினாறு",
      "பதினேழு",
      "பதினெட்டு",
      "பத்தொன்பது",
    ];
    const tens = [
      "",
      "பத்து",
      "இருபது",
      "முப்பது",
      "நாற்பது",
      "ஐம்பது",
      "அறுபது",
      "எழுபது",
      "எண்பது",
      "தொண்ணூறு",
    ];
    const tensPrefix = [
      "",
      "",
      "இருபத்தி",
      "முப்பத்தி",
      "நாற்பத்தி",
      "ஐம்பத்தி",
      "அறுபத்தி",
      "எழுபத்தி",
      "எண்பத்தி",
      "தொண்ணூற்றி",
    ];
    const hundreds = [
      "",
      "நூறு",
      "இருநூறு",
      "முந்நூறு",
      "நானூறு",
      "ஐந்நூறு",
      "அறுநூறு",
      "எழுநூறு",
      "எண்ணூறு",
      "தொள்ளாயிரம்",
    ];
    const hundredsPrefix = [
      "",
      "நூற்று",
      "இருநூற்று",
      "முந்நூற்று",
      "நானூற்று",
      "ஐந்நூற்று",
      "அறுநூற்று",
      "எழுநூற்று",
      "எண்ணூற்று",
      "தொள்ளாயிரத்து",
    ];
    const thousandStems = [
      "",
      "ஆயிரம்",
      "இரண்டாயிரம்",
      "மூன்றாயிரம்",
      "நான்காயிரம்",
      "ஐந்தாயிரம்",
      "ஆறாயிரம்",
      "ஏழாயிரம்",
      "எட்டாயிரம்",
      "ஒன்பதாயிரம்",
      "பத்தாயிரம்",
    ];
    const thousandPrefixStems = [
      "",
      "ஆயிரத்து",
      "இரண்டாயிரத்து",
      "மூன்றாயிரத்து",
      "நான்காயிரத்து",
      "ஐந்தாயிரத்து",
      "ஆறாயிரத்து",
      "ஏழாயிரத்து",
      "எட்டாயிரத்து",
      "ஒன்பதாயிரத்து",
      "பத்தாயிரத்து",
    ];

    if (num < 20) return ones[num];
    if (num < 100) {
      const t = Math.floor(num / 10);
      const r = num % 10;
      return r === 0 ? tens[t] : `${tensPrefix[t]} ${ones[r]}`;
    }
    if (num < 1000) {
      const h = Math.floor(num / 100);
      const r = num % 100;
      return r === 0 ? hundreds[h] : `${hundredsPrefix[h]} ${tamilIntToWords(r)}`;
    }
    if (num < 100000) {
      const k = Math.floor(num / 1000);
      const r = num % 1000;
      if (k <= 10) {
        return r === 0 ? thousandStems[k] : `${thousandPrefixStems[k]} ${tamilIntToWords(r)}`;
      }
      return r === 0
        ? `${tamilIntToWords(k)} ஆயிரம்`
        : `${tamilIntToWords(k)} ஆயிரத்து ${tamilIntToWords(r)}`;
    }
    if (num < 10000000) {
      const l = Math.floor(num / 100000);
      const r = num % 100000;
      const prefix = l === 1 ? "ஒரு" : tamilIntToWords(l);
      return r === 0 ? `${prefix} லட்சம்` : `${prefix} லட்சத்து ${tamilIntToWords(r)}`;
    }
    const c = Math.floor(num / 10000000);
    const r = num % 10000000;
    const prefix = c === 1 ? "ஒரு" : tamilIntToWords(c);
    return r === 0 ? `${prefix} கோடி` : `${prefix} கோடியே ${tamilIntToWords(r)}`;
  }

  function numberStringToTamil(rawNum) {
    const clean = String(rawNum).replace(/,/g, "");
    const parts = clean.split(".");
    const intStr = parts[0] || "0";
    const fracStr = parts[1] ? parts[1].replace(/0+$/, "") : "";
    const digits = ["பூஜ்யம்", "ஒன்று", "இரண்டு", "மூன்று", "நான்கு", "ஐந்து", "ஆறு", "ஏழு", "எட்டு", "ஒன்பது"];

    const intVal = Number(intStr);
    let intWords;
    if (!Number.isFinite(intVal) || intStr.length > 9) {
      intWords = intStr
        .split("")
        .map((d) => digits[Number(d)] || d)
        .join(" ");
    } else {
      intWords = tamilIntToWords(intVal);
    }

    if (!fracStr) {
      return intWords;
    }

    const fracWords = fracStr
      .split("")
      .map((d) => digits[Number(d)] || d)
      .join(" ");
    return `${intWords} புள்ளி ${fracWords}`;
  }

  function cleanSpeechText(raw) {
    if (!raw) return "";
    let text = String(raw)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, " ")
      .replace(/[✓✕]/g, " ");

    if (currentLang === "ta") {
      text = text
        // Remove redundant English parenthetical hints & crop suffixes in Tamil speech
        .replace(/\(\s*(?:kg|quintal|roi)\s*\)/gi, " ")
        .replace(/\(\s*"?what\s*if\??"?\s*\)/gi, " ")
        .replace(/\(\s*[A-Za-z][A-Za-z\s-]{1,30}\s*\)/g, " ")
        .replace(/·\s*[A-Za-z][A-Za-z\s-]{1,30}$/g, " ")
        .replace(/\(\s*மொத்த நிலத்திற்கு\s*₹\s*\)/g, " மொத்த நிலத்திற்கு ரூபாயில் ")
        .replace(/\(\s*₹\s*\)/g, " ")
        // Context-aware slash handling (per unit vs alternative)
        .replace(/\/\s*(?:கிலோ|kg)\b/gi, " ஒரு கிலோவுக்கு ")
        .replace(/\/\s*(?:குவிண்டால்|quintal)\b/gi, " ஒரு குவிண்டாலுக்கு ")
        .replace(/\//g, " அல்லது ")
        // Signed currency & numbers
        .replace(/[−-]\s*₹/g, " மைனஸ் ரூபாய் ")
        .replace(/\+\s*₹/g, " ரூபாய் ")
        .replace(/₹/g, " ரூபாய் ")
        .replace(/(\d+(?:\.\d+)?)\s*–\s*(\d+(?:\.\d+)?)/g, "$1 முதல் $2")
        .replace(/(^|[\s:(])[−-](\d)/g, "$1 மைனஸ் $2")
        .replace(/(^|[\s:(])\+([\d])/g, "$1$2")
        .replace(/%/g, " சதவீதம் ")
        // Common English terms inside Tamil UI
        .replace(/WhatsApp-ல்/gi, "வாட்ஸ்அப்பில்")
        .replace(/\bPDF\b/gi, "பி டி எஃப்")
        .replace(/\bkg\b/gi, "கிலோ")
        .replace(/\bQuintal\b/gi, "குவிண்டால்")
        // Convert all numeric values into spoken Tamil number words
        .replace(/\d[\d,]*(?:\.\d+)?/g, (numMatch) => ` ${numberStringToTamil(numMatch)} `);
    } else {
      text = text
        .replace(/\/\s*kg\b/gi, " per kg ")
        .replace(/\/\s*quintal\b/gi, " per quintal ")
        .replace(/\//g, " or ")
        .replace(/[−-]\s*₹/g, " minus rupees ")
        .replace(/\+\s*₹/g, " rupees ")
        .replace(/₹/g, " rupees ")
        .replace(/(\d)\s*–\s*(\d)/g, "$1 to $2")
        .replace(/(^|[\s:(])[−-](\d)/g, "$1 minus $2")
        .replace(/(^|[\s:(])\+([\d])/g, "$1$2")
        .replace(/%/g, " percent ");
    }

    return text
      .replace(/[·|]/g, ", ")
      .replace(/\(\s*\)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* Offline phonetic Tamil-to-Romanized converter used ONLY as a fallback when
     the browser/OS has no Tamil TTS voice or the network Tamil voice fails. */
  function tamilToPhonetic(text) {
    const vowels = {
      "\u0B85": "a",
      "\u0B86": "aa",
      "\u0B87": "i",
      "\u0B88": "ee",
      "\u0B89": "u",
      "\u0B8A": "oo",
      "\u0B8E": "e",
      "\u0B8F": "ae",
      "\u0B90": "ai",
      "\u0B92": "o",
      "\u0B93": "oa",
      "\u0B94": "au",
      "\u0B83": "h",
    };

    const vowelSigns = {
      "\u0BBE": "aa",
      "\u0BBF": "i",
      "\u0BC0": "ee",
      "\u0BC1": "u",
      "\u0BC2": "oo",
      "\u0BC6": "e",
      "\u0BC7": "ae",
      "\u0BC8": "ai",
      "\u0BCA": "o",
      "\u0BCB": "oa",
      "\u0BCC": "au",
      "\u0BCD": "",
    };

    const consonants = {
      "\u0B95": "k",
      "\u0B99": "ng",
      "\u0B9A": "s",
      "\u0B9C": "j",
      "\u0B9E": "ny",
      "\u0B9F": "t",
      "\u0BA3": "n",
      "\u0BA4": "th",
      "\u0BA8": "n",
      "\u0BA9": "n",
      "\u0BAA": "p",
      "\u0BAE": "m",
      "\u0BAF": "y",
      "\u0BB0": "r",
      "\u0BB1": "r",
      "\u0BB2": "l",
      "\u0BB3": "l",
      "\u0BB4": "zh",
      "\u0BB5": "v",
      "\u0BB7": "sh",
      "\u0BB8": "s",
      "\u0BB9": "h",
    };

    const PULLI = "\u0BCD";
    const isTamilChar = (ch) => ch >= "\u0B80" && ch <= "\u0BFF";

    return text.replace(/[\u0B80-\u0BFF]+/g, (word) => {
      let out = "";
      let i = 0;
      while (i < word.length) {
        const ch = word[i];
        const next = word[i + 1];

        // Special Grantha clusters: க்ஷ -> ksh, ஸ்ரீ / ஶ்ரீ -> sri
        if (
          ch === "\u0B95" &&
          next === PULLI &&
          word[i + 2] === "\u0BB7"
        ) {
          const sign = word[i + 3];
          const v = sign && Object.prototype.hasOwnProperty.call(vowelSigns, sign) ? vowelSigns[sign] : "a";
          out += "ksh" + v;
          i += sign && Object.prototype.hasOwnProperty.call(vowelSigns, sign) ? 4 : 3;
          continue;
        }
        if (ch === "\u0BB8" && next === PULLI && word[i + 2] === "\u0BB0" && word[i + 3] === "\u0BC0") {
          out += "sri";
          i += 4;
          continue;
        }
        if (ch === "\u0B83" && next === "\u0BAA") {
          const sign = word[i + 2];
          const v = sign && Object.prototype.hasOwnProperty.call(vowelSigns, sign) ? vowelSigns[sign] : "a";
          out += "f" + v;
          i += sign && Object.prototype.hasOwnProperty.call(vowelSigns, sign) ? 3 : 2;
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(vowels, ch)) {
          out += vowels[ch];
          i += 1;
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(consonants, ch)) {
          let base = consonants[ch];
          const hasSign = next && Object.prototype.hasOwnProperty.call(vowelSigns, next);
          const isPureConsonant = next === PULLI;
          const vowelPart = hasSign ? vowelSigns[next] : "a";

          const prevCh = i > 0 ? word[i - 1] : "";
          const prevPrevCh = i > 1 ? word[i - 2] : "";
          const afterPulli = prevCh === PULLI;
          const isDoubled = afterPulli && prevPrevCh === ch;
          const afterNasal =
            afterPulli &&
            (prevPrevCh === "\u0B99" ||
              prevPrevCh === "\u0B9E" ||
              prevPrevCh === "\u0BA3" ||
              prevPrevCh === "\u0BA8" ||
              prevPrevCh === "\u0BA9" ||
              prevPrevCh === "\u0BAE");
          const intervocalic = i > 0 && !afterPulli && isTamilChar(prevCh) && !isPureConsonant;

          if (ch === "\u0B95" && (afterNasal || intervocalic)) base = "g";
          else if (
            ch === "\u0B9A" &&
            (isDoubled ||
              (isPureConsonant && word[i + 2] === "\u0B9A") ||
              (afterPulli && prevPrevCh === "\u0B9F"))
          ) {
            base = "ch";
          } else if (ch === "\u0B9A" && afterNasal) base = "j";
          else if (ch === "\u0B9F" && isPureConsonant && word[i + 2] === "\u0B9A") base = "t";
          else if (ch === "\u0B9F" && !isDoubled && (intervocalic || afterNasal || i === 0)) base = "d";
          else if (ch === "\u0BA4" && !isDoubled && (intervocalic || afterNasal)) base = "dh";
          else if (ch === "\u0BAA" && !isDoubled && (intervocalic || afterNasal)) base = "b";
          else if (ch === "\u0BB1" && isPureConsonant && word[i + 2] === "\u0BB1") base = "t";
          else if (ch === "\u0BB1" && isDoubled) base = "r";
          else if (ch === "\u0BB1" && afterPulli && prevPrevCh === "\u0BA9") base = "dr";
          else if (ch === "\u0BB4") base = "l";

          out += isPureConsonant ? base : base + vowelPart;
          i += hasSign ? 2 : 1;
          continue;
        }

        out += ch;
        i += 1;
      }
      return out;
    });
  }

  function dispatchUtterance(text, langTag, voiceObj, onErrorFallback) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langTag;
    utterance.rate = 0.94;
    utterance.pitch = 1;
    if (voiceObj) {
      utterance.voice = voiceObj;
    }

    activeUtterance = utterance;
    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null;
    };
    utterance.onerror = (event) => {
      const wasActive = activeUtterance === utterance;
      if (wasActive) activeUtterance = null;
      if (!wasActive) return;
      if (event && (event.error === "interrupted" || event.error === "canceled")) return;
      if (typeof onErrorFallback === "function") {
        onErrorFallback();
      }
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      if (typeof onErrorFallback === "function") {
        onErrorFallback();
      }
    }
  }

  function speak(rawText, force) {
    if (!voiceEnabled && !force) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      return;
    }

    const text = cleanSpeechText(rawText);
    if (!text) return;

    clearTimeout(speechDispatchTimer);
    activeUtterance = null;

    const wasBusy =
      window.speechSynthesis.speaking ||
      window.speechSynthesis.pending ||
      window.speechSynthesis.paused;

    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }

    speechDispatchTimer = setTimeout(() => {
      if (currentLang === "ta") {
        const tamilVoice = findBestVoice("ta", false);
        const speakPhoneticFallback = () => {
          const engVoice = findBestVoice("en", false);
          const phonetic = tamilToPhonetic(text);
          dispatchUtterance(phonetic, engVoice ? engVoice.lang : "en-IN", engVoice);
        };

        // If browser loaded its voice list and has zero Tamil voices, use offline phonetic Tamil
        if (availableVoices.length > 0 && !tamilVoice) {
          speakPhoneticFallback();
          return;
        }

        // Try native Tamil TTS (with automatic fallback to local Tamil or phonetic if it errors)
        dispatchUtterance(text, tamilVoice ? tamilVoice.lang : "ta-IN", tamilVoice, () => {
          const localTa = findBestVoice("ta", true);
          if (localTa && (!tamilVoice || localTa.name !== tamilVoice.name)) {
            dispatchUtterance(text, localTa.lang, localTa, speakPhoneticFallback);
          } else {
            speakPhoneticFallback();
          }
        });
      } else {
        const engVoice = findBestVoice("en", false);
        dispatchUtterance(text, engVoice ? engVoice.lang : "en-IN", engVoice);
      }
    }, wasBusy ? 60 : 10);
  }

  function speakOnceForElement(el, text) {
    const now = Date.now();
    if (el && lastSpokenEl === el && now - lastSpokenAt < 250) {
      return;
    }
    lastSpokenEl = el;
    lastSpokenAt = now;
    speak(text);
  }

  let isRestoringSession = false;

  function saveSessionState() {
    if (isRestoringSession) return;
    try {
      const state = {
        selectedCategory,
        searchQuery,
        selectedCropId,
        form: {
          landArea: els.landArea.value,
          expectedYield: els.expectedYield.value,
          yieldUnit: els.yieldUnit.value,
          sellingPrice: els.sellingPrice.value,
          seedCost: els.seedCost.value,
          fertilizerCost: els.fertilizerCost.value,
          pesticideCost: els.pesticideCost.value,
          labourCost: els.labourCost.value,
          irrigationCost: els.irrigationCost.value,
          machineryCost: els.machineryCost.value,
          otherCost: els.otherCost.value,
        },
        hasCalculated: Boolean(lastCalculation && !els.resultSection.hidden),
        simulatedPrice: lastCalculation ? lastCalculation.simulatedPrice : null,
        scrollY: Math.round(window.scrollY || 0),
        updatedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function loadSessionState() {
    try {
      const raw = localStorage.getItem(STORAGE_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }

  function restoreSessionState() {
    const session = loadSessionState();
    if (!session) return;

    isRestoringSession = true;
    try {
      if (typeof session.selectedCategory === "string") {
        selectedCategory = session.selectedCategory;
        els.categoryFilters.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-category") === selectedCategory);
        });
      }

      if (typeof session.searchQuery === "string") {
        searchQuery = session.searchQuery;
        els.cropSearch.value = searchQuery;
        els.clearSearchBtn.hidden = searchQuery.length === 0;
      }

      if (session.selectedCropId) {
        const crop = getCropById(session.selectedCropId);
        if (crop) {
          selectedCropId = crop.id;
          updateSelectedCropBanner(crop);
          renderTips(crop);
          els.calculatorSection.hidden = false;
          els.tipsSection.hidden = false;

          const f = session.form || {};
          els.landArea.value = f.landArea !== undefined ? f.landArea : crop.sample.landArea;
          els.expectedYield.value =
            f.expectedYield !== undefined ? f.expectedYield : crop.sample.expectedYield;
          const unit = f.yieldUnit === "quintal" || f.yieldUnit === "kg" ? f.yieldUnit : crop.sample.yieldUnit;
          els.yieldUnit.value = unit;
          els.yieldUnit.dataset.prev = unit;
          els.sellingPrice.value =
            f.sellingPrice !== undefined ? f.sellingPrice : crop.sample.sellingPrice;
          els.seedCost.value = f.seedCost !== undefined ? f.seedCost : crop.sample.seedCost;
          els.fertilizerCost.value =
            f.fertilizerCost !== undefined ? f.fertilizerCost : crop.sample.fertilizerCost;
          els.pesticideCost.value =
            f.pesticideCost !== undefined ? f.pesticideCost : crop.sample.pesticideCost;
          els.labourCost.value = f.labourCost !== undefined ? f.labourCost : crop.sample.labourCost;
          els.irrigationCost.value =
            f.irrigationCost !== undefined ? f.irrigationCost : crop.sample.irrigationCost;
          els.machineryCost.value =
            f.machineryCost !== undefined ? f.machineryCost : crop.sample.machineryCost;
          els.otherCost.value = f.otherCost !== undefined ? f.otherCost : crop.sample.otherCost;
          updateSellingPriceLabel();

          if (session.hasCalculated) {
            calculateFromForm({ skipScroll: true });
            if (
              lastCalculation &&
              typeof session.simulatedPrice === "number" &&
              !Number.isNaN(session.simulatedPrice) &&
              session.simulatedPrice >= 0
            ) {
              const sliderMin = Number(els.whatIfSlider.min);
              const sliderMax = Number(els.whatIfSlider.max);
              if (session.simulatedPrice < sliderMin) {
                els.whatIfSlider.min = String(Math.floor(session.simulatedPrice));
                els.whatIfMinLabel.textContent = formatPriceINR(Number(els.whatIfSlider.min));
              }
              if (session.simulatedPrice > sliderMax) {
                els.whatIfSlider.max = String(Math.ceil(session.simulatedPrice));
                els.whatIfMaxLabel.textContent = formatPriceINR(Number(els.whatIfSlider.max));
              }
              els.whatIfSlider.value = String(session.simulatedPrice);
              renderResults(session.simulatedPrice);
            }
          }
        }
      }
    } finally {
      isRestoringSession = false;
    }

    return typeof session.scrollY === "number" ? session.scrollY : 0;
  }

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function formatINR(amount, showSign) {
    const rounded = Math.round(Number(amount) || 0);
    const absStr = Math.abs(rounded).toLocaleString("en-IN");
    if (rounded < 0) {
      return `-₹${absStr}`;
    }
    if (showSign && rounded > 0) {
      return `+₹${absStr}`;
    }
    return `₹${absStr}`;
  }

  function formatPriceINR(amount) {
    const num = Number(amount) || 0;
    const isWhole = Math.abs(num - Math.round(num)) < 0.01;
    return (
      "₹" +
      num.toLocaleString("en-IN", {
        minimumFractionDigits: isWhole ? 0 : 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function getCategoryLabel(catKey) {
    const map = {
      cereals: t("catCereals"),
      vegetables: t("catVegetables"),
      fruits: t("catFruits"),
      cash: t("catCash"),
      pulses: t("catPulses"),
    };
    return map[catKey] || catKey;
  }

  function getCropById(id) {
    return CROPS.find((c) => c.id === id) || null;
  }

  function getUnitShort(unit) {
    return unit === "quintal" ? t("unitShortQuintal") : t("unitShortKg");
  }

  /* ------------------------------------------------------------------------
     6. LANGUAGE SWITCHING & TRANSLATION APPLICATION
     ------------------------------------------------------------------------ */
  function applyLanguage() {
    document.documentElement.lang = currentLang;
    els.langToggleLabel.textContent = t("toggleBtn");
    updateVoiceButtonUI();

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) {
        node.textContent = t(key);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (key) {
        node.setAttribute("placeholder", t(key));
      }
    });

    updateSellingPriceLabel();
    renderCropGallery();

    if (selectedCropId) {
      const crop = getCropById(selectedCropId);
      if (crop) {
        updateSelectedCropBanner(crop);
        renderTips(crop);
      }
    }

    if (lastCalculation) {
      renderResults(lastCalculation.simulatedPrice);
      drawCostChart(lastCalculation.expenses, lastCalculation.totalCost);
    }

    renderHistory();
  }

  function updateSellingPriceLabel() {
    const unit = els.yieldUnit.value;
    els.sellingPriceLabelText.textContent =
      unit === "quintal" ? t("sellingPriceQuintal") : t("sellingPriceKg");
  }

  /* ------------------------------------------------------------------------
     7. CROP GALLERY RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  function renderCropGallery() {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CROPS.filter((crop) => {
      const matchCat = selectedCategory === "all" || crop.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        crop.nameEn.toLowerCase().includes(q) ||
        crop.nameTa.toLowerCase().includes(q) ||
        crop.category.toLowerCase().includes(q)
      );
    });

    els.cropGrid.innerHTML = "";

    if (filtered.length === 0) {
      els.cropEmpty.hidden = false;
      return;
    }

    els.cropEmpty.hidden = true;

    const fragment = document.createDocumentFragment();

    filtered.forEach((crop) => {
      const isSelected = crop.id === selectedCropId;
      const card = document.createElement("article");
      card.className = "crop-card" + (isSelected ? " selected" : "");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", isSelected ? "true" : "false");

      const primaryName = currentLang === "ta" ? crop.nameTa : crop.nameEn;
      const secondaryName = currentLang === "ta" ? crop.nameEn : crop.nameTa;
      const catLabel = getCategoryLabel(crop.category);
      const btnText = isSelected ? t("selectedCropBtn") : t("selectCrop");

      card.innerHTML = `
        ${isSelected ? '<span class="crop-tick" aria-label="Selected">✓</span>' : ""}
        <div class="crop-card-media">
          <img
            src="${crop.image}"
            alt="${crop.nameEn} (${crop.nameTa})"
          />
          <div class="crop-emoji-fallback" style="background-color: ${crop.fallbackBg};" hidden>
            <span aria-hidden="true">${crop.emoji}</span>
          </div>
        </div>
        <div class="crop-card-body">
          <p class="crop-category-text">${catLabel}</p>
          <h3 class="crop-name-primary">${primaryName}</h3>
          <p class="crop-name-secondary">${secondaryName}</p>
          <button type="button" class="crop-select-btn">${btnText}</button>
        </div>
      `;

      const img = card.querySelector("img");
      const fallback = card.querySelector(".crop-emoji-fallback");
      img.addEventListener("error", () => {
        img.hidden = true;
        fallback.hidden = false;
      });

      const handlePick = () => selectCrop(crop.id);
      card.addEventListener("click", handlePick);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handlePick();
        }
      });

      fragment.appendChild(card);
    });

    els.cropGrid.appendChild(fragment);
  }

  function updateSelectedCropBanner(crop) {
    els.selectedCropImg.hidden = false;
    els.selectedCropFallback.hidden = true;
    els.selectedCropImg.src = crop.image;
    els.selectedCropImg.alt = `${crop.nameEn} (${crop.nameTa})`;
    els.selectedCropFallback.style.backgroundColor = crop.fallbackBg;
    els.selectedCropEmoji.textContent = crop.emoji;

    const primary = currentLang === "ta" ? crop.nameTa : crop.nameEn;
    const secondary = currentLang === "ta" ? crop.nameEn : crop.nameTa;
    els.selectedCropName.textContent = `${crop.emoji} ${primary} · ${secondary}`;
    els.selectedCropSub.textContent = t("selectedCropSub");
  }

  function selectCrop(cropId) {
    const crop = getCropById(cropId);
    if (!crop) return;

    selectedCropId = crop.id;
    renderCropGallery();
    updateSelectedCropBanner(crop);
    fillSampleValues(crop);
    renderTips(crop);

    els.calculatorSection.hidden = false;
    els.tipsSection.hidden = false;
    els.resultSection.hidden = true;
    els.formError.hidden = true;
    lastCalculation = null;

    els.calculatorSection.scrollIntoView({ behavior: "smooth", block: "start" });
    saveSessionState();
  }

  function fillSampleValues(crop) {
    const s = crop.sample;
    els.landArea.value = s.landArea;
    els.seedCost.value = s.seedCost;
    els.fertilizerCost.value = s.fertilizerCost;
    els.pesticideCost.value = s.pesticideCost;
    els.labourCost.value = s.labourCost;
    els.irrigationCost.value = s.irrigationCost;
    els.machineryCost.value = s.machineryCost;
    els.otherCost.value = s.otherCost;
    els.expectedYield.value = s.expectedYield;
    els.yieldUnit.value = s.yieldUnit;
    els.yieldUnit.dataset.prev = s.yieldUnit;
    els.sellingPrice.value = s.sellingPrice;
    updateSellingPriceLabel();
  }

  function resetFormFields() {
    els.landArea.value = "1";
    els.seedCost.value = "";
    els.fertilizerCost.value = "";
    els.pesticideCost.value = "";
    els.labourCost.value = "";
    els.irrigationCost.value = "";
    els.machineryCost.value = "";
    els.otherCost.value = "";
    els.expectedYield.value = "";
    els.sellingPrice.value = "";
    els.formError.hidden = true;
    els.resultSection.hidden = true;
    lastCalculation = null;
    saveSessionState();
  }

  /* ------------------------------------------------------------------------
     8. FORM VALIDATION & PROFIT CALCULATION
     ------------------------------------------------------------------------ */
  function readNonNegativeNumber(inputEl) {
    const raw = inputEl.value.trim();
    if (raw === "") return 0;
    const num = Number(raw);
    if (Number.isNaN(num)) return NaN;
    return num;
  }

  function calculateFromForm(options) {
    const opts = options || {};
    const crop = getCropById(selectedCropId);
    if (!crop) return;

    const fields = [
      els.landArea,
      els.expectedYield,
      els.sellingPrice,
      els.seedCost,
      els.fertilizerCost,
      els.pesticideCost,
      els.labourCost,
      els.irrigationCost,
      els.machineryCost,
      els.otherCost,
    ];

    const values = fields.map(readNonNegativeNumber);
    if (values.some((v) => Number.isNaN(v) || v < 0)) {
      els.formError.textContent = t("negativeError");
      els.formError.hidden = false;
      if (!opts.skipScroll) speak(els.formError.textContent);
      return;
    }

    const [
      landArea,
      expectedYield,
      sellingPrice,
      seedCost,
      fertilizerCost,
      pesticideCost,
      labourCost,
      irrigationCost,
      machineryCost,
      otherCost,
    ] = values;

    if (landArea <= 0) {
      els.formError.textContent = t("zeroAreaError");
      els.formError.hidden = false;
      els.landArea.focus();
      if (!opts.skipScroll) speak(els.formError.textContent);
      return;
    }

    els.formError.hidden = true;

    const expenses = [
      { key: "labelSeedCost", amount: seedCost, color: CHART_COLORS[0] },
      { key: "labelFertilizerCost", amount: fertilizerCost, color: CHART_COLORS[1] },
      { key: "labelPesticideCost", amount: pesticideCost, color: CHART_COLORS[2] },
      { key: "labelLabourCost", amount: labourCost, color: CHART_COLORS[3] },
      { key: "labelIrrigationCost", amount: irrigationCost, color: CHART_COLORS[4] },
      { key: "labelMachineryCost", amount: machineryCost, color: CHART_COLORS[5] },
      { key: "labelOtherCost", amount: otherCost, color: CHART_COLORS[6] },
    ];

    const totalCost = expenses.reduce((sum, item) => sum + item.amount, 0);

    lastCalculation = {
      cropId: crop.id,
      landArea,
      expectedYield,
      yieldUnit: els.yieldUnit.value,
      basePrice: sellingPrice,
      simulatedPrice: sellingPrice,
      expenses,
      totalCost,
    };

    setupWhatIfSlider(sellingPrice, els.yieldUnit.value);
    renderResults(sellingPrice);
    drawCostChart(expenses, totalCost);

    els.resultSection.hidden = false;
    els.saveToast.hidden = true;
    if (!opts.skipScroll) {
      els.resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
      speak(`${els.verdictText.textContent}. ${els.meterStatusLabel.textContent} ${els.gaugeNetProfit.textContent}`);
    }
    saveSessionState();
  }

  function setupWhatIfSlider(basePrice, unit) {
    const safeBase = basePrice > 0 ? basePrice : unit === "quintal" ? 2000 : 20;
    const min = Math.max(0, Math.floor(safeBase * 0.4));
    const max = Math.max(min + 20, Math.ceil(safeBase * 1.8));
    const step = max - min > 1000 ? 50 : max - min > 250 ? 10 : 1;

    els.whatIfSlider.min = String(min);
    els.whatIfSlider.max = String(max);
    els.whatIfSlider.step = String(step);
    els.whatIfSlider.value = String(basePrice);

    els.whatIfMinLabel.textContent = formatPriceINR(min);
    els.whatIfMaxLabel.textContent = formatPriceINR(max);
  }

  function renderResults(activePrice) {
    if (!lastCalculation) return;
    const crop = getCropById(lastCalculation.cropId);
    if (!crop) return;

    lastCalculation.simulatedPrice = activePrice;

    const { landArea, expectedYield, yieldUnit, totalCost, basePrice } = lastCalculation;
    const totalYield = expectedYield * landArea;
    const totalRevenue = totalYield * activePrice;
    const netProfit = totalRevenue - totalCost;
    const profitPerAcre = landArea > 0 ? netProfit / landArea : 0;
    const roiPercent =
      totalCost > 0 ? (netProfit / totalCost) * 100 : totalRevenue > 0 ? 100 : 0;
    const breakEvenPrice = totalYield > 0 ? totalCost / totalYield : 0;

    const unitText = getUnitShort(yieldUnit);

    // Populate numbers
    els.resTotalCost.textContent = formatINR(totalCost);
    els.resTotalRevenue.textContent = formatINR(totalRevenue);
    els.resNetProfit.textContent = formatINR(netProfit, true);
    els.resProfitAcre.textContent = formatINR(profitPerAcre, true);
    els.resRoi.textContent = `${roiPercent >= 0 ? "+" : ""}${roiPercent.toFixed(1)}%`;
    els.resBreakEven.textContent = `${formatPriceINR(breakEvenPrice)} / ${unitText}`;

    // Determine status: profit, break-even, or loss
    const evenThreshold = Math.max(500, totalCost * 0.03);
    let status = "even";
    if (totalCost === 0 && totalRevenue === 0) {
      status = "even";
    } else if (netProfit > evenThreshold) {
      status = "profit";
    } else if (netProfit < -evenThreshold) {
      status = "loss";
    }

    // Update Verdict Banner & Highlight Card
    els.verdictBanner.className = `verdict-banner verdict-${status}`;
    els.metricNetCard.className = "card metric-card metric-highlight";
    els.gaugeNetProfit.className = "meter-readout-value tabular-nums";

    if (status === "profit") {
      els.verdictIcon.textContent = "🎉";
      els.verdictText.textContent = roiPercent >= 20 ? t("verdictGoodProfit") : t("verdictSmallProfit");
      els.meterStatusLabel.textContent = t("statusProfit");
    } else if (status === "loss") {
      els.verdictIcon.textContent = "⚠️";
      els.verdictText.textContent = t("verdictLoss");
      els.meterStatusLabel.textContent = t("statusLoss");
      els.metricNetCard.classList.add("is-loss");
      els.gaugeNetProfit.classList.add("is-loss");
    } else {
      els.verdictIcon.textContent = "⚖️";
      els.verdictText.textContent = t("verdictBreakEven");
      els.meterStatusLabel.textContent = t("statusEven");
      els.metricNetCard.classList.add("is-even");
      els.gaugeNetProfit.classList.add("is-even");
    }

    els.gaugeNetProfit.textContent = formatINR(netProfit, true);

    // Animate Semi-Circle Profit Meter Needle (-90deg to +90deg)
    let angle = 0;
    if (totalCost === 0 && totalRevenue === 0) {
      angle = 0;
    } else {
      // Map ROI from -100%..+100% smoothly into -86deg..+86deg
      const clampedRoi = Math.max(-100, Math.min(100, roiPercent));
      angle = (clampedRoi / 100) * 86;
    }
    els.gaugeNeedle.setAttribute("transform", `rotate(${angle.toFixed(1)} 160 160)`);

    // What-If Display
    els.whatIfPriceDisplay.textContent = `${formatPriceINR(activePrice)} / ${unitText}`;
    const baseNet = totalYield * basePrice - totalCost;
    const diff = netProfit - baseNet;
    if (Math.abs(activePrice - basePrice) < 0.01) {
      els.whatIfDiffLabel.textContent = `${t("whatIfOriginal")}: ${formatPriceINR(basePrice)}`;
    } else {
      els.whatIfDiffLabel.textContent = `${t("whatIfOriginal")}: ${formatPriceINR(
        basePrice
      )} (${formatINR(diff, true)})`;
    }

    // Print Summary Line
    const cropLabel = currentLang === "ta" ? `${crop.nameTa} (${crop.nameEn})` : `${crop.nameEn} (${crop.nameTa})`;
    els.printCropSummary.textContent = `${cropLabel} · ${landArea} ${t("acreShort")} · ${new Date().toLocaleDateString(
      currentLang === "ta" ? "ta-IN" : "en-IN"
    )}`;

    // Update WhatsApp Share URL
    updateWhatsappLink({
      crop,
      landArea,
      totalCost,
      totalRevenue,
      netProfit,
      roiPercent,
      breakEvenPrice,
      unitText,
    });
  }

  /* ------------------------------------------------------------------------
     9. PURE CANVAS COST BREAKDOWN PIE/DONUT CHART
     ------------------------------------------------------------------------ */
  function drawCostChart(expenses, totalCost) {
    const canvas = els.costChart;
    const ctx = canvas.getContext("2d");
    const size = 280;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 112;
    const innerRadius = 62;

    if (totalCost <= 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2, true);
      ctx.fillStyle = "#EFEBE9";
      ctx.fill();

      ctx.fillStyle = "#5D4037";
      ctx.font = "bold 18px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹0", cx, cy);

      els.costLegend.innerHTML = `<p class="history-empty">${t("noCostChartMsg")}</p>`;
      return;
    }

    let startAngle = -Math.PI / 2;
    expenses.forEach((item) => {
      if (item.amount <= 0) return;
      const sliceAngle = (item.amount / totalCost) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.stroke();
      startAngle += sliceAngle;
    });

    // Donut cutout
    ctx.beginPath();
    ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    ctx.fillStyle = "#5D4037";
    ctx.font = "600 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t("chartTotalLabel"), cx, cy - 12);

    ctx.fillStyle = "#3E2723";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(formatINR(totalCost), cx, cy + 12);

    // Legend with percentage bars
    els.costLegend.innerHTML = "";
    expenses.forEach((item) => {
      const pct = totalCost > 0 ? (item.amount / totalCost) * 100 : 0;
      const row = document.createElement("div");
      row.className = "legend-row";
      row.innerHTML = `
        <div class="legend-top">
          <span class="legend-name">
            <span class="legend-swatch" style="background-color: ${item.color};"></span>
            <span>${t(item.key)}</span>
          </span>
          <span class="legend-amount">${formatINR(item.amount)} (${pct.toFixed(0)}%)</span>
        </div>
        <div class="legend-bar-track">
          <div class="legend-bar-fill" style="width: ${pct.toFixed(1)}%; background-color: ${item.color};"></div>
        </div>
      `;
      els.costLegend.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     10. TIPS SECTION
     ------------------------------------------------------------------------ */
  function renderTips(crop) {
    const tipsList = crop.tips[currentLang] || crop.tips.en;
    els.tipsGrid.innerHTML = "";
    tipsList.forEach((tip, index) => {
      const card = document.createElement("div");
      card.className = "tip-item";
      card.innerHTML = `
        <span class="tip-number">${index + 1}</span>
        <p class="tip-text">${tip}</p>
      `;
      els.tipsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     11. SAVE HISTORY & WHATSAPP SHARE
     ------------------------------------------------------------------------ */
  function updateWhatsappLink({
    crop,
    landArea,
    totalCost,
    totalRevenue,
    netProfit,
    roiPercent,
    breakEvenPrice,
    unitText,
  }) {
    const lines =
      currentLang === "ta"
        ? [
            `🌾 *${t("appName")}*`,
            `பயிர்: ${crop.emoji} ${crop.nameTa} (${crop.nameEn})`,
            `பரப்பளவு: ${landArea} ஏக்கர்`,
            `மொத்த செலவு: ${formatINR(totalCost)}`,
            `மொத்த வருமானம்: ${formatINR(totalRevenue)}`,
            `நிகர லாபம் / நஷ்டம்: ${formatINR(netProfit, true)} (${roiPercent.toFixed(1)}%)`,
            `சமநிலை விலை: ${formatPriceINR(breakEvenPrice)} / ${unitText}`,
          ]
        : [
            `🌾 *${t("appName")}*`,
            `Crop: ${crop.emoji} ${crop.nameEn} (${crop.nameTa})`,
            `Land Area: ${landArea} acres`,
            `Total Cost: ${formatINR(totalCost)}`,
            `Total Revenue: ${formatINR(totalRevenue)}`,
            `Net Profit / Loss: ${formatINR(netProfit, true)} (${roiPercent.toFixed(1)}%)`,
            `Break-even Price: ${formatPriceINR(breakEvenPrice)} / ${unitText}`,
          ];

    const encoded = encodeURIComponent(lines.join("\n"));
    els.whatsappShareBtn.href = `https://wa.me/?text=${encoded}`;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
  }

  function saveCurrentCalculation() {
    if (!lastCalculation) return;
    const crop = getCropById(lastCalculation.cropId);
    if (!crop) return;

    const totalYield = lastCalculation.expectedYield * lastCalculation.landArea;
    const totalRevenue = totalYield * lastCalculation.simulatedPrice;
    const netProfit = totalRevenue - lastCalculation.totalCost;

    const entry = {
      id: Date.now().toString(36),
      savedAt: new Date().toISOString(),
      cropId: crop.id,
      landArea: lastCalculation.landArea,
      expectedYield: lastCalculation.expectedYield,
      yieldUnit: lastCalculation.yieldUnit,
      sellingPrice: lastCalculation.simulatedPrice,
      expenses: {
        seedCost: Number(els.seedCost.value) || 0,
        fertilizerCost: Number(els.fertilizerCost.value) || 0,
        pesticideCost: Number(els.pesticideCost.value) || 0,
        labourCost: Number(els.labourCost.value) || 0,
        irrigationCost: Number(els.irrigationCost.value) || 0,
        machineryCost: Number(els.machineryCost.value) || 0,
        otherCost: Number(els.otherCost.value) || 0,
      },
      totalCost: lastCalculation.totalCost,
      totalRevenue,
      netProfit,
    };

    const history = loadHistory();
    history.unshift(entry);
    saveHistory(history.slice(0, 20)); // Keep latest 20 entries
    renderHistory();

    els.saveToast.hidden = false;
    speak(t("savedSuccess"));
    setTimeout(() => {
      els.saveToast.hidden = true;
    }, 3200);
  }

  function renderHistory() {
    const history = loadHistory();
    els.historyList.innerHTML = "";

    if (history.length === 0) {
      els.clearHistoryBtn.hidden = true;
      els.historyList.innerHTML = `<p class="history-empty">${t("historyEmpty")}</p>`;
      return;
    }

    els.clearHistoryBtn.hidden = false;

    history.forEach((item) => {
      const crop = getCropById(item.cropId);
      if (!crop) return;

      const dateStr = new Date(item.savedAt).toLocaleDateString(
        currentLang === "ta" ? "ta-IN" : "en-IN",
        { day: "numeric", month: "short", year: "numeric" }
      );
      const cropName =
        currentLang === "ta" ? `${crop.nameTa} (${crop.nameEn})` : `${crop.nameEn} (${crop.nameTa})`;
      const netClass = item.netProfit >= 0 ? "history-net-profit" : "history-net-loss";

      const row = document.createElement("div");
      row.className = "history-item";
      row.innerHTML = `
        <div class="history-item-main">
          <span class="history-emoji" aria-hidden="true">${crop.emoji}</span>
          <div>
            <p class="history-title">${cropName}</p>
            <p class="history-meta">${dateStr} · ${item.landArea} ${t("acreShort")}</p>
            <div class="history-numbers">
              <span>${t("metricTotalCost")}: <strong>${formatINR(item.totalCost)}</strong></span>
              <span>${t("metricTotalRevenue")}: <strong>${formatINR(item.totalRevenue)}</strong></span>
              <span class="${netClass}">${t("metricNetProfit")}: ${formatINR(item.netProfit, true)}</span>
            </div>
          </div>
        </div>
        <div class="history-actions">
          <button type="button" class="btn btn-outline btn-sm history-load-btn">${t("loadBtn")}</button>
          <button type="button" class="btn btn-outline btn-sm history-del-btn">${t("deleteBtn")}</button>
        </div>
      `;

      row.querySelector(".history-load-btn").addEventListener("click", () => {
        loadHistoryItem(item);
      });

      row.querySelector(".history-del-btn").addEventListener("click", () => {
        const next = loadHistory().filter((h) => h.id !== item.id);
        saveHistory(next);
        renderHistory();
      });

      els.historyList.appendChild(row);
    });
  }

  function loadHistoryItem(item) {
    const crop = getCropById(item.cropId);
    if (!crop) return;

    selectedCropId = crop.id;
    renderCropGallery();
    updateSelectedCropBanner(crop);
    renderTips(crop);

    els.landArea.value = item.landArea;
    els.expectedYield.value = item.expectedYield;
    els.yieldUnit.value = item.yieldUnit;
    els.yieldUnit.dataset.prev = item.yieldUnit;
    els.sellingPrice.value = item.sellingPrice;
    els.seedCost.value = item.expenses.seedCost;
    els.fertilizerCost.value = item.expenses.fertilizerCost;
    els.pesticideCost.value = item.expenses.pesticideCost;
    els.labourCost.value = item.expenses.labourCost;
    els.irrigationCost.value = item.expenses.irrigationCost;
    els.machineryCost.value = item.expenses.machineryCost;
    els.otherCost.value = item.expenses.otherCost;
    updateSellingPriceLabel();

    els.calculatorSection.hidden = false;
    els.tipsSection.hidden = false;
    calculateFromForm();
  }

  /* ------------------------------------------------------------------------
     12. EVENT LISTENERS
     ------------------------------------------------------------------------ */
  function bindTouchVoiceGuidance() {
    if ("speechSynthesis" in window) {
      refreshVoices();
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }

    // Speak input & select labels when touched/focused
    document.addEventListener("focusin", (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;

      if (target.id === "crop-search") {
        speakOnceForElement(target, t("voiceSearchHint"));
        return;
      }

      if (target.id === "whatif-slider") {
        speakOnceForElement(target, `${t("voiceSliderHint")}, ${els.whatIfPriceDisplay.textContent}`);
        return;
      }

      if (target.id === "yieldUnit") {
        const unitLabel = target.options[target.selectedIndex]?.textContent || "";
        speakOnceForElement(target, `${t("voiceYieldUnit")}, ${unitLabel}`);
        return;
      }

      if (target.matches("#profit-form input")) {
        const label = document.querySelector(`label[for="${target.id}"]`);
        const labelText = label ? label.textContent : target.getAttribute("aria-label") || "";
        const val = target.value.trim();
        const spoken = val ? `${labelText}, ${t("voiceValue")} ${val}` : labelText;
        speakOnceForElement(target, spoken);
      }
    });

    // Speak tapped cards, buttons, metrics, tips, chart rows, and history items (capture phase so crop card DOM exists before re-render)
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // Ignore toggles handled explicitly
      if (target.closest("#voice-toggle") || target.closest("#lang-toggle")) return;

      // Ignore input/select clicks (already spoken on focusin)
      if (target.closest("input, select, label")) return;

      const cropCard = target.closest(".crop-card");
      if (cropCard) {
        const title = cropCard.querySelector(".crop-name-primary")?.textContent || "";
        const cat = cropCard.querySelector(".crop-category-text")?.textContent || "";
        speakOnceForElement(cropCard, `${title}, ${cat}, ${t("voiceCropSelected")}`);
        return;
      }

      const cropBanner = target.closest(".selected-crop-banner");
      if (cropBanner && !target.closest("#change-crop-btn")) {
        const crop = getCropById(selectedCropId);
        const bannerName = crop ? (currentLang === "ta" ? crop.nameTa : crop.nameEn) : els.selectedCropName.textContent;
        speakOnceForElement(cropBanner, `${t("selectedCropLabel")}: ${bannerName}`);
        return;
      }

      const filterBtn = target.closest(".filter-btn");
      if (filterBtn) {
        speakOnceForElement(filterBtn, `${t("voiceCategoryPrefix")}: ${filterBtn.textContent}`);
        return;
      }

      const metricCard = target.closest(".metric-card");
      if (metricCard) {
        const lbl = metricCard.querySelector(".metric-label")?.textContent || "";
        const val = metricCard.querySelector(".metric-value")?.textContent || "";
        speakOnceForElement(metricCard, `${lbl}: ${val}`);
        return;
      }

      const verdictBanner = target.closest(".verdict-banner");
      if (verdictBanner) {
        speakOnceForElement(verdictBanner, els.verdictText.textContent);
        return;
      }

      const meterCard = target.closest(".meter-card");
      if (meterCard) {
        speakOnceForElement(
          meterCard,
          `${t("profitMeterTitle")}: ${els.meterStatusLabel.textContent} ${els.gaugeNetProfit.textContent}`
        );
        return;
      }

      const legendRow = target.closest(".legend-row");
      if (legendRow) {
        const name = legendRow.querySelector(".legend-name")?.textContent || "";
        const amt = legendRow.querySelector(".legend-amount")?.textContent || "";
        speakOnceForElement(legendRow, `${name}: ${amt}`);
        return;
      }

      const tipItem = target.closest(".tip-item");
      if (tipItem) {
        const num = tipItem.querySelector(".tip-number")?.textContent || "";
        const txt = tipItem.querySelector(".tip-text")?.textContent || "";
        speakOnceForElement(tipItem, `${num}. ${txt}`);
        return;
      }

      const historyActionBtn = target.closest(".history-load-btn, .history-del-btn");
      if (historyActionBtn) {
        speakOnceForElement(historyActionBtn, historyActionBtn.textContent);
        return;
      }

      const historyItem = target.closest(".history-item");
      if (historyItem) {
        const title = historyItem.querySelector(".history-title")?.textContent || "";
        const nums = historyItem.querySelector(".history-numbers")?.textContent || "";
        speakOnceForElement(historyItem, `${title}. ${nums}`);
        return;
      }

      const btnOrLink = target.closest("button, a");
      if (btnOrLink) {
        if (
          btnOrLink.id === "calculate-btn" ||
          btnOrLink.id === "save-calc-btn" ||
          btnOrLink.id === "whatif-minus" ||
          btnOrLink.id === "whatif-plus"
        ) {
          return; // verdict, saved confirmation, or updated simulation speaks after state updates
        }
        if (btnOrLink.id === "clear-search-btn") {
          speakOnceForElement(btnOrLink, t("voiceClearSearch"));
          return;
        }
        const label = btnOrLink.textContent?.trim() || btnOrLink.getAttribute("aria-label") || "";
        if (label) {
          speakOnceForElement(btnOrLink, label);
        }
      }
    }, true);
  }

  function bindEvents() {
    els.voiceToggle.addEventListener("click", () => {
      voiceEnabled = !voiceEnabled;
      saveVoicePreference(voiceEnabled);
      updateVoiceButtonUI();
      if (voiceEnabled) {
        speak(t("voiceTurnedOn"), true);
      } else {
        speak(t("voiceTurnedOff"), true);
      }
    });

    els.langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ta" ? "en" : "ta";
      saveLanguage(currentLang);
      applyLanguage();
      speak(t("voiceLangSwitched"));
    });

    els.cropSearch.addEventListener("input", () => {
      searchQuery = els.cropSearch.value;
      els.clearSearchBtn.hidden = searchQuery.length === 0;
      renderCropGallery();
      saveSessionState();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      els.cropSearch.value = "";
      els.clearSearchBtn.hidden = true;
      renderCropGallery();
      saveSessionState();
      els.cropSearch.focus();
    });

    els.categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      selectedCategory = btn.getAttribute("data-category") || "all";
      els.categoryFilters.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderCropGallery();
      saveSessionState();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      selectedCategory = "all";
      searchQuery = "";
      els.cropSearch.value = "";
      els.clearSearchBtn.hidden = true;
      els.categoryFilters.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-category") === "all");
      });
      renderCropGallery();
      saveSessionState();
    });

    els.changeCropBtn.addEventListener("click", () => {
      document.getElementById("crop-gallery").scrollIntoView({ behavior: "smooth" });
    });

    // Convert yield & price seamlessly if unit dropdown changes between kg and quintal
    els.yieldUnit.dataset.prev = els.yieldUnit.value;
    els.yieldUnit.addEventListener("change", () => {
      const previousUnit = els.yieldUnit.dataset.prev || "kg";
      const newUnit = els.yieldUnit.value;
      const curYield = Number(els.expectedYield.value);
      const curPrice = Number(els.sellingPrice.value);

      if (previousUnit === "kg" && newUnit === "quintal") {
        if (!Number.isNaN(curYield) && curYield > 0) {
          els.expectedYield.value = Number((curYield / 100).toFixed(2));
        }
        if (!Number.isNaN(curPrice) && curPrice > 0) {
          els.sellingPrice.value = Number((curPrice * 100).toFixed(2));
        }
      } else if (previousUnit === "quintal" && newUnit === "kg") {
        if (!Number.isNaN(curYield) && curYield > 0) {
          els.expectedYield.value = Number((curYield * 100).toFixed(2));
        }
        if (!Number.isNaN(curPrice) && curPrice > 0) {
          els.sellingPrice.value = Number((curPrice / 100).toFixed(2));
        }
      }

      els.yieldUnit.dataset.prev = newUnit;
      updateSellingPriceLabel();
      saveSessionState();
      const unitLabel = els.yieldUnit.options[els.yieldUnit.selectedIndex]?.textContent || "";
      speak(unitLabel);
    });

    // Auto-save whenever any calculator input changes
    els.profitForm.addEventListener("input", () => {
      saveSessionState();
    });

    els.profitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      calculateFromForm();
    });

    els.loadSampleBtn.addEventListener("click", () => {
      const crop = getCropById(selectedCropId);
      if (crop) {
        fillSampleValues(crop);
        els.formError.hidden = true;
        saveSessionState();
      }
    });

    els.resetBtn.addEventListener("click", () => {
      resetFormFields();
    });

    let whatIfSpeechTimer = null;
    els.whatIfSlider.addEventListener("input", () => {
      renderResults(Number(els.whatIfSlider.value));
      saveSessionState();
      clearTimeout(whatIfSpeechTimer);
      whatIfSpeechTimer = setTimeout(() => {
        speak(`${els.whatIfPriceDisplay.textContent}. ${els.meterStatusLabel.textContent} ${els.gaugeNetProfit.textContent}`);
      }, 350);
    });

    els.whatIfMinus.addEventListener("click", () => {
      const step = Number(els.whatIfSlider.step) || 1;
      const min = Number(els.whatIfSlider.min) || 0;
      const next = Math.max(min, Number(els.whatIfSlider.value) - step);
      els.whatIfSlider.value = String(next);
      renderResults(next);
      saveSessionState();
      speak(`${els.whatIfPriceDisplay.textContent}. ${els.meterStatusLabel.textContent} ${els.gaugeNetProfit.textContent}`);
    });

    els.whatIfPlus.addEventListener("click", () => {
      const step = Number(els.whatIfSlider.step) || 1;
      const max = Number(els.whatIfSlider.max) || 100;
      const next = Math.min(max, Number(els.whatIfSlider.value) + step);
      els.whatIfSlider.value = String(next);
      renderResults(next);
      saveSessionState();
      speak(`${els.whatIfPriceDisplay.textContent}. ${els.meterStatusLabel.textContent} ${els.gaugeNetProfit.textContent}`);
    });

    els.saveCalcBtn.addEventListener("click", saveCurrentCalculation);

    els.printBtn.addEventListener("click", () => {
      window.print();
    });

    els.clearHistoryBtn.addEventListener("click", () => {
      saveHistory([]);
      renderHistory();
    });

    // Persist exact scroll position so user resumes right where they stopped
    let scrollTimer = null;
    window.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(saveSessionState, 150);
      },
      { passive: true }
    );
    window.addEventListener("pagehide", saveSessionState);
    window.addEventListener("beforeunload", saveSessionState);
  }

  /* ------------------------------------------------------------------------
     13. INITIALIZE APP
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();
    bindTouchVoiceGuidance();
    const savedScrollY = restoreSessionState();
    applyLanguage();
    if (savedScrollY > 0) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedScrollY, behavior: "auto" });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
