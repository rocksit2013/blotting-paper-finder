(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BlottingPaperFinder = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FREE_SHIP_THRESHOLD = 24.95;
  var FLAT_US_SHIP = 6.99;

  var CATALOG = {
    bc100: {
      sku: 'PC-BC-100',
      name: 'Bamboo Charcoal 1-Pack (100 Oversized 125 × 75 mm Sheets)',
      format: '75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 100,
      price: 7.95,
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    bc200: {
      sku: 'PC-BC-200',
      name: 'Bamboo Charcoal 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 200,
      price: 12.99,
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    bc600: {
      sku: 'PC-BC-600',
      name: 'Bamboo Charcoal 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 600,
      price: 30.95,
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    gt100: {
      sku: 'PC-GT-100',
      name: 'Green Tea 1-Pack (100 Oversized 125 × 75 mm Sheets)',
      format: '75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 100,
      price: 7.95,
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    gt200: {
      sku: 'PC-GT-200',
      name: 'Green Tea 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 200,
      price: 12.99,
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    gt600: {
      sku: 'PC-GT-600',
      name: 'Green Tea 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 600,
      price: 30.95,
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    rs100: {
      sku: 'PC-RS-100',
      name: 'Rose 1-Pack (100 Oversized 125 × 75 mm Sheets)',
      format: '75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 100,
      price: 7.95,
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    rs200: {
      sku: 'PC-RS-200',
      name: 'Rose 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 200,
      price: 12.99,
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    rs600: {
      sku: 'PC-RS-600',
      name: 'Rose 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 600,
      price: 30.95,
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    duoBcGt400: {
      sku: 'PC-VAR-BCGT-400',
      name: 'Charcoal & Green Tea Oversized Duo (400 Sheets · 4 Wallets)',
      format: '4 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: '2-Series Duo (Unscented Bamboo Charcoal + Light Botanical Green Tea)',
      sheets: 400,
      price: 24.95,
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=Charcoal%20%26%20Green%20Tea%20Duo%20%28400%20Sheets%29'
    },
    duoBcRs400: {
      sku: 'PC-VAR-BCRS-400',
      name: 'Charcoal & Rose Oversized Duo (400 Sheets · 4 Wallets)',
      format: '4 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: '2-Series Duo (Unscented Bamboo Charcoal + Soft Floral Rose)',
      sheets: 400,
      price: 24.95,
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=Charcoal%20%26%20Rose%20Duo%20%28400%20Sheets%29'
    },
    trio300: {
      sku: 'PC-VAR-TRIO-300',
      name: '3-Scent Oversized Discovery Trio (300 Sheets · 3 Wallets)',
      format: '3 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: 'All 3 Varieties (Bamboo Charcoal + Green Tea + Rose)',
      sheets: 300,
      price: 24.95,
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=3-Scent%20Discovery%20Trio%20%28300%20Sheets%29'
    },
    trio600: {
      sku: 'PC-VAR-TRIO-600',
      name: '3-Scent Oversized Family 6-Pack (600 Sheets · 6 Wallets)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: 'All 3 Varieties (2 Charcoal + 2 Green Tea + 2 Rose)',
      sheets: 600,
      price: 32.95,
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=3-Scent%20Family%206-Pack%20%28600%20Sheets%29'
    },
    compactSingle: {
      sku: 'PC-KIT-BC-100',
      name: 'Touchless Mirror & Puff Blotting Compact (100 Square Sheets + Puff)',
      format: 'Refillable Brushed-Silver Vanity Mirror Compact + 5-Layer Peel-Away Puff',
      scent: 'Choose Unscented Charcoal, Green Tea, or Rose on Product Page',
      sheets: 100,
      price: 9.99,
      url: 'https://pleasingcare.com/product/compact/'
    },
    compactStarter300: {
      sku: 'PC-BUNDLE-TRIO-300',
      name: '300-Sheet Touchless Compact Starter Trio (1 Mirror Compact + 2 Square Refill Boxes)',
      format: 'Refillable Mirror & Puff Compact + 2 Dedicated Square Refill Boxes (300 Square Sheets + 3 Puffs)',
      scent: 'All 3 Varieties Assortment',
      sheets: 300,
      price: 24.95,
      url: 'https://pleasingcare.com/product/compact-starter-trio/'
    },
    compactCollector3: {
      sku: 'PC-COMPACT-TRIO-3',
      name: '3-Compact Collector Trio (3 Full Mirror & Puff Compacts · 300 Square Sheets)',
      format: '3 Complete Refillable Mirror & 5-Layer Puff Compacts (Charcoal, Green Tea & Rose)',
      scent: 'All 3 Varieties (3 Separate Mirror Compacts)',
      sheets: 300,
      price: 28.95,
      url: 'https://pleasingcare.com/product/compact-collector-trio/'
    },
    sys300: {
      sku: 'PC-SYS-BC-300',
      name: 'Purse & Desk Shine Reset System (200 Oversized 125×75 mm Sheets + 1 Mirror Compact)',
      format: 'Mixed System: 2 × 125 × 75 mm Pop-Up Wallets (D874,921 S) + 1 Touchless Mirror & Puff Compact',
      scent: '100% Unscented Bamboo Charcoal',
      sheets: 300,
      price: 24.95,
      url: 'https://pleasingcare.com/product/purse-and-desk-shine-system/'
    },
    sys700: {
      sku: 'PC-SYS-BC-700',
      name: 'Purse & Desk Annual Stock-Up System (600 Oversized 125×75 mm Sheets + 1 Mirror Compact)',
      format: 'Mixed System: 6 × 125 × 75 mm Pop-Up Wallets (D874,921 S) + 1 Touchless Mirror & Puff Compact',
      scent: '100% Unscented Bamboo Charcoal',
      sheets: 700,
      price: 36.95,
      url: 'https://pleasingcare.com/product/purse-and-desk-shine-system/'
    }
  };

  function enrichItem(item, sheetsPerDay) {
    var ship = item.price >= FREE_SHIP_THRESHOLD ? 0 : FLAT_US_SHIP;
    var landed = Math.round((item.price + ship) * 100) / 100;
    var per100Product = Math.round((item.price / (item.sheets / 100)) * 100) / 100;
    var per100Landed = Math.round((landed / (item.sheets / 100)) * 100) / 100;
    var days = Math.max(15, Math.round(item.sheets / Math.max(1, sheetsPerDay)));
    return {
      sku: item.sku,
      name: item.name,
      format: item.format,
      scent: item.scent,
      sheets: item.sheets,
      price: item.price,
      shipping: ship,
      landedTotal: landed,
      freeShippingUnlocked: ship === 0,
      per100Product: per100Product,
      per100Landed: per100Landed,
      estimatedDaysSupply: days,
      url: item.url
    };
  }

  function recommend(opts) {
    var scenario = (opts && opts.scenario) || 'everyday';
    var scent = (opts && opts.scent) || 'unscented';
    var usage = (opts && opts.usage) || 'moderate';
    var goal = (opts && opts.goal) || 'freeship';

    var sheetsPerDay = usage === 'light' ? 2 : (usage === 'heavy' ? 5 : 3);
    var primaryKey = 'bc600';
    var runnerUpKey = 'sys300';
    var singleTrialKey = 'bc200';
    var whyLine = '';

    if (scenario === 'mirror') {
      singleTrialKey = 'compactSingle';
      if (scent === 'unscented') {
        primaryKey = usage === 'heavy' ? 'sys700' : 'sys300';
        runnerUpKey = 'compactStarter300';
        whyLine = 'Pairs a touchless mirror-and-puff compact for purse vanity touch-ups with slim 8 mm 125 × 75 mm pop-up wallets for your desk—unlocking $0.00 Free US Shipping right at $24.95+.';
      } else {
        primaryKey = usage === 'heavy' ? 'compactCollector3' : 'compactStarter300';
        runnerUpKey = 'sys300';
        whyLine = 'Delivers touchless 5-layer peel-away puff application with dedicated custom-fit square sheets and built-in travel mirror, crossing $24.95 for $0.00 Free US Shipping.';
      }
    } else if (scenario === 'event') {
      singleTrialKey = scent === 'rose' ? 'rs200' : (scent === 'greentea' ? 'gt200' : 'bc200');
      if (scent === 'mix') {
        primaryKey = 'trio600';
        runnerUpKey = 'trio300';
      } else if (scent === 'rose') {
        primaryKey = 'rs600';
        runnerUpKey = 'duoBcRs400';
      } else if (scent === 'greentea') {
        primaryKey = 'gt600';
        runnerUpKey = 'duoBcGt400';
      } else {
        primaryKey = 'bc600';
        runnerUpKey = 'sys700';
      }
      whyLine = 'Six separate 100-sheet pop-up wallets (8 mm slim) let you stock Women’s & Men’s restroom trays, bridal clutches, and groom pockets cleanly with single-touch dispensing and $0.00 US shipping.';
    } else {
      // everyday or makeup/sunscreen
      if (scent === 'mix') {
        singleTrialKey = 'bc200';
        primaryKey = usage === 'heavy' ? 'trio600' : 'trio300';
        runnerUpKey = usage === 'heavy' ? 'trio300' : 'trio600';
        whyLine = 'Lets you test all three uncoated 125 × 75 mm (+34%) plant-fiber sheets (Unscented Charcoal, Green Tea, and Rose) with $0.00 Free US Shipping—only $4.97 more landed than a single 2-Pack.';
      } else if (scent === 'greentea') {
        singleTrialKey = usage === 'light' ? 'gt100' : 'gt200';
        primaryKey = usage === 'heavy' ? 'gt600' : 'duoBcGt400';
        runnerUpKey = usage === 'heavy' ? 'duoBcGt400' : 'gt600';
        whyLine = 'Oversized 125 × 75 mm (+34%) pale yellow-sage sheets blot T-zone shine after sunscreen sets in one gentle press-and-lift while unlocking $0.00 Free US Shipping.';
      } else if (scent === 'rose') {
        singleTrialKey = usage === 'light' ? 'rs100' : 'rs200';
        primaryKey = usage === 'heavy' ? 'rs600' : 'duoBcRs400';
        runnerUpKey = usage === 'heavy' ? 'duoBcRs400' : 'rs600';
        whyLine = 'Oversized 125 × 75 mm (+34%) dusty-blush sheets lift surface shine over makeup without cakey powder build-up while unlocking $0.00 Free US Shipping.';
      } else {
        singleTrialKey = usage === 'light' ? 'bc100' : 'bc200';
        primaryKey = usage === 'heavy' ? 'bc600' : 'sys300';
        runnerUpKey = usage === 'heavy' ? 'sys700' : 'bc600';
        whyLine = '100% unscented misty blue-grey 125 × 75 mm (+34%) sheets give full forehead/T-zone press-and-lift coverage with zero fragrance or powder, unlocking $0.00 Free US Shipping at $24.95+.';
      }
    }

    var freeShipPick = enrichItem(CATALOG[primaryKey], sheetsPerDay);
    var altFreeShipPick = enrichItem(CATALOG[runnerUpKey], sheetsPerDay);
    var singlePick = enrichItem(CATALOG[singleTrialKey], sheetsPerDay);

    var extraDelta = Math.round((freeShipPick.landedTotal - singlePick.landedTotal) * 100) / 100;
    var extraSheets = freeShipPick.sheets - singlePick.sheets;

    var selectedPrimary = goal === 'trial' ? singlePick : freeShipPick;
    var comparisonPick = goal === 'trial' ? freeShipPick : singlePick;

    return {
      inputs: { scenario: scenario, scent: scent, usage: usage, goal: goal, sheetsPerDay: sheetsPerDay },
      primary: selectedPrimary,
      comparison: comparisonPick,
      freeShipWinner: freeShipPick,
      runnerUpFreeShip: altFreeShipPick,
      trialOption: singlePick,
      deltaLandedUsd: extraDelta,
      extraSheetsUnlocked: extraSheets,
      whyLine: whyLine,
      formatReminder: 'Format note: 125 × 75 mm wallet sheets and Touchless Mirror & Puff Compact square refills are separate physical formats and are not interchangeable.'
    };
  }

  return {
    FREE_SHIP_THRESHOLD: FREE_SHIP_THRESHOLD,
    FLAT_US_SHIP: FLAT_US_SHIP,
    CATALOG: CATALOG,
    recommend: recommend
  };
});
