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
      shortName: 'Bamboo Charcoal 1-Pack (100ct)',
      format: '1 × 75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 100,
      price: 7.95,
      why: 'Single 100-sheet slim 8 mm pop-up wallet of 100% unscented Bamboo Charcoal 125 × 75 mm (+34%) sheets ($7.95 + $6.99 flat US shipping = $14.94 landed).',
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    bc200: {
      sku: 'PC-BC-200',
      name: 'Bamboo Charcoal 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      shortName: 'Bamboo Charcoal 2-Pack (200ct)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 200,
      price: 12.99,
      why: 'Two slim 8 mm pop-up wallets (200 unscented 125 × 75 mm Bamboo Charcoal sheets total; $12.99 + $6.99 flat US shipping = $19.98 landed)—keep one in your bag and one at your desk.',
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    bc600: {
      sku: 'PC-BC-600',
      name: 'Bamboo Charcoal 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      shortName: 'Bamboo Charcoal 6-Pack (600ct)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: '100% Unscented (Fragrance-Free)',
      sheets: 600,
      price: 30.95,
      why: 'Six separate 100-sheet pop-up wallets (600 unscented 125 × 75 mm sheets) for flat press-and-lift touch-ups over makeup/SPF or group trays—our lowest $5.16/100 cost with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/charcoal/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    gt100: {
      sku: 'PC-GT-100',
      name: 'Green Tea 1-Pack (100 Oversized 125 × 75 mm Sheets)',
      shortName: 'Green Tea 1-Pack (100ct)',
      format: '1 × 75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 100,
      price: 7.95,
      why: 'Single 100-sheet slim 8 mm pop-up wallet of pale yellow-sage Green Tea 125 × 75 mm (+34%) sheets ($7.95 + $6.99 flat US shipping = $14.94 landed).',
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    gt200: {
      sku: 'PC-GT-200',
      name: 'Green Tea 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      shortName: 'Green Tea 2-Pack (200ct)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 200,
      price: 12.99,
      why: 'Two slim 8 mm pop-up wallets (200 pale yellow-sage Green Tea 125 × 75 mm sheets; $12.99 + $6.99 flat US shipping = $19.98 landed) for daytime commutes and post-SPF resets.',
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    gt600: {
      sku: 'PC-GT-600',
      name: 'Green Tea 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      shortName: 'Green Tea 6-Pack (600ct)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Light Botanical Green Tea',
      sheets: 600,
      price: 30.95,
      why: 'Six separate 100-sheet pop-up wallets (600 pale yellow-sage Green Tea 125 × 75 mm sheets) for pure single-scent press-and-lift touch-ups at $5.16/100 with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/green-tea/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    rs100: {
      sku: 'PC-RS-100',
      name: 'Rose 1-Pack (100 Oversized 125 × 75 mm Sheets)',
      shortName: 'Rose 1-Pack (100ct)',
      format: '1 × 75 × 90 × 8 mm Pop-Up Wallet (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 100,
      price: 7.95,
      why: 'Single 100-sheet slim 8 mm pop-up wallet of dusty-blush Rose 125 × 75 mm (+34%) sheets ($7.95 + $6.99 flat US shipping = $14.94 landed).',
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=100%20sheets%20%281%20pack%29'
    },
    rs200: {
      sku: 'PC-RS-200',
      name: 'Rose 2-Pack (200 Oversized 125 × 75 mm Sheets)',
      shortName: 'Rose 2-Pack (200ct)',
      format: '2 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 200,
      price: 12.99,
      why: 'Two slim 8 mm pop-up wallets (200 dusty-blush Rose 125 × 75 mm sheets; $12.99 + $6.99 flat US shipping = $19.98 landed) for evening clutches and bridal touch-ups.',
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=200%20sheets%20%282%20packs%29'
    },
    rs600: {
      sku: 'PC-RS-600',
      name: 'Rose 6-Pack (600 Oversized 125 × 75 mm Sheets)',
      shortName: 'Rose 6-Pack (600ct)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (+34% sheet area; U.S. Design Patent No. D874,921 S)',
      scent: 'Soft Floral Rose',
      sheets: 600,
      price: 30.95,
      why: 'Six separate 100-sheet pop-up wallets (600 dusty-blush Rose 125 × 75 mm sheets) for pure floral press-and-lift touch-ups or bridal lounges at $5.16/100 with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/rose/?attribute_pack-size=600%20sheets%20%286%20packs%29'
    },
    duoBcGt400: {
      sku: 'PC-VAR-BCGT-400',
      name: 'Charcoal & Green Tea Oversized Duo (400 Sheets · 4 Wallets)',
      shortName: 'Charcoal + Green Tea Duo (400ct)',
      format: '4 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: '2-Series Duo (2 Unscented Charcoal + 2 Green Tea Wallets)',
      sheets: 400,
      price: 24.95,
      why: 'Pairs 2 Unscented Bamboo Charcoal wallets + 2 Green Tea 125 × 75 mm (+34%) wallets (400 sheets total) to unlock $0.00 Free US Shipping right at $24.95 ($6.24 / 100 sheets).',
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=Charcoal%20%2B%20Green%20Tea%20Duo%20%28400%20Sheets%29'
    },
    duoBcRs400: {
      sku: 'PC-VAR-BCRS-400',
      name: 'Charcoal & Rose Oversized Duo (400 Sheets · 4 Wallets)',
      shortName: 'Charcoal + Rose Duo (400ct)',
      format: '4 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: '2-Series Duo (2 Unscented Charcoal + 2 Rose Wallets)',
      sheets: 400,
      price: 24.95,
      why: 'Pairs 2 Unscented Bamboo Charcoal wallets + 2 Rose 125 × 75 mm (+34%) wallets (400 sheets total) to unlock $0.00 Free US Shipping right at $24.95 ($6.24 / 100 sheets).',
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=Charcoal%20%2B%20Rose%20Duo%20%28400%20Sheets%29'
    },
    trio300: {
      sku: 'PC-VAR-TRIO-300',
      name: '3-Scent Oversized Discovery Trio (300 Sheets · 3 Wallets)',
      shortName: '3-Scent Discovery Trio (300ct)',
      format: '3 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: 'All 3 Varieties (1 Charcoal + 1 Green Tea + 1 Rose Wallet)',
      sheets: 300,
      price: 24.95,
      why: 'Includes 1 Unscented Charcoal + 1 Green Tea + 1 Rose oversized 125 × 75 mm (+34%) pop-up wallet (300 sheets total) with $0.00 Free US Shipping at $24.95—just $4.97 more landed than a 2-Pack.',
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=3-Scent%20Discovery%20Trio%20%28300%20Sheets%29'
    },
    trio600: {
      sku: 'PC-VAR-TRIO-600',
      name: '3-Scent Oversized Family 6-Pack (600 Sheets · 6 Wallets)',
      shortName: '3-Scent Family 6-Pack (600ct)',
      format: '6 × 75 × 90 × 8 mm Pop-Up Wallets (125 × 75 mm +34%; U.S. Design Patent No. D874,921 S)',
      scent: 'All 3 Varieties (2 Charcoal + 2 Green Tea + 2 Rose Wallets)',
      sheets: 600,
      price: 32.95,
      why: 'Six 100-sheet pop-up wallets across all three varieties (2 Charcoal, 2 Green Tea, 2 Rose; 600 oversized 125 × 75 mm sheets) at $5.49/100 with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/product/variety-blotting-paper-packs/?attribute_variety-pack=3-Scent%20Family%206-Pack%20%28600%20Sheets%29'
    },
    compactBc: {
      sku: 'PC-KIT-BC-100',
      name: 'Touchless Mirror & Puff Blotting Compact — Bamboo Charcoal (100 Square Sheets + Puff)',
      shortName: 'Charcoal Mirror & Puff Compact (100ct)',
      format: '1 Refillable Brushed-Silver Vanity Mirror Compact + 5-Layer Peel-Away Puff (Zero Wallets)',
      scent: '100% Unscented (Bamboo Charcoal)',
      sheets: 100,
      price: 9.99,
      why: 'Single refillable travel vanity mirror compact pre-loaded with 100 unscented Bamboo Charcoal custom-fit square sheets and 1 five-layer peel-away puff ($9.99 + $6.99 flat US shipping = $16.98 landed).',
      url: 'https://pleasingcare.com/product/compact/?attribute_paper-type=Bamboo%20Charcoal'
    },
    compactGt: {
      sku: 'PC-KIT-GT-100',
      name: 'Touchless Mirror & Puff Blotting Compact — Green Tea (100 Square Sheets + Puff)',
      shortName: 'Green Tea Mirror & Puff Compact (100ct)',
      format: '1 Refillable Brushed-Silver Vanity Mirror Compact + 5-Layer Peel-Away Puff (Zero Wallets)',
      scent: 'Light Botanical Green Tea',
      sheets: 100,
      price: 9.99,
      why: 'Single refillable travel vanity mirror compact pre-loaded with 100 pale yellow-sage Green Tea custom-fit square sheets and 1 five-layer peel-away puff ($9.99 + $6.99 flat US shipping = $16.98 landed).',
      url: 'https://pleasingcare.com/product/compact/?attribute_paper-type=Green%20Tea'
    },
    compactRs: {
      sku: 'PC-KIT-RS-100',
      name: 'Touchless Mirror & Puff Blotting Compact — Rose (100 Square Sheets + Puff)',
      shortName: 'Rose Mirror & Puff Compact (100ct)',
      format: '1 Refillable Brushed-Silver Vanity Mirror Compact + 5-Layer Peel-Away Puff (Zero Wallets)',
      scent: 'Soft Floral Rose',
      sheets: 100,
      price: 9.99,
      why: 'Single refillable travel vanity mirror compact pre-loaded with 100 dusty-blush Rose custom-fit square sheets and 1 five-layer peel-away puff ($9.99 + $6.99 flat US shipping = $16.98 landed).',
      url: 'https://pleasingcare.com/product/compact/?attribute_paper-type=Rose'
    },
    compactStarter300: {
      sku: 'PC-BUNDLE-TRIO-300',
      name: '300-Sheet Touchless Compact Starter Trio (1 Mirror Compact + 2 Square Refill Boxes)',
      shortName: 'Compact Starter Trio (300ct)',
      format: '1 Refillable Mirror & Puff Compact + 2 Dedicated Square Refill Boxes (300 Square Sheets + 3 Puffs)',
      scent: 'All 3 Varieties Assortment',
      sheets: 300,
      price: 24.95,
      why: 'Combines 1 Touchless Mirror & Puff Compact with 2 dedicated 100-sheet Square Refill Boxes (300 square sheets + 3 puffs total) to unlock $0.00 Free US Shipping right at $24.95.',
      url: 'https://pleasingcare.com/product/compact-starter-trio/'
    },
    compactCollector3: {
      sku: 'PC-COMPACT-TRIO-3',
      name: '3-Compact Collector Trio (3 Full Mirror & Puff Compacts · 300 Square Sheets)',
      shortName: '3-Compact Collector Trio (300ct)',
      format: '3 Complete Refillable Mirror & 5-Layer Puff Compacts (Charcoal, Green Tea & Rose)',
      scent: 'All 3 Varieties (3 Complete Mirror Compacts)',
      sheets: 300,
      price: 28.95,
      why: 'Three complete refillable vanity mirror compacts (1 Charcoal, 1 Green Tea, 1 Rose; 300 square sheets + 3 puffs) for multiple bags or gifting with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/product/compact-collector-trio/'
    },
    sys300: {
      sku: 'PC-SYS-BC-300',
      name: 'Purse & Desk Shine Reset System (200 Oversized 125×75 mm Sheets + 1 Mirror Compact)',
      shortName: 'Purse & Desk System (300ct)',
      format: 'Mixed System: 2 × 125 × 75 mm Pop-Up Wallets (D874,921 S) + 1 Touchless Mirror & Puff Compact',
      scent: '100% Unscented Bamboo Charcoal',
      sheets: 300,
      price: 24.95,
      why: 'Pairs two 125 × 75 mm Unscented Bamboo Charcoal pop-up wallets (200 sheets) for your desk with 1 Touchless Mirror & Puff Compact (100 dedicated square sheets) for your bag at $24.95 + $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/product/purse-and-desk-shine-system/?attribute_system-size=300%20Sheets%20%E2%80%94%201%20Charcoal%20Compact%20%2B%20Charcoal%202-Pack%20%28125%20%C3%97%2075%20mm%29'
    },
    sys700: {
      sku: 'PC-SYS-BC-700',
      name: 'Purse & Desk Annual Stock-Up System (600 Oversized 125×75 mm Sheets + 1 Mirror Compact)',
      shortName: 'Purse & Desk Annual System (700ct)',
      format: 'Mixed System: 6 × 125 × 75 mm Pop-Up Wallets (D874,921 S) + 1 Touchless Mirror & Puff Compact',
      scent: '100% Unscented Bamboo Charcoal',
      sheets: 700,
      price: 36.95,
      why: 'Pairs six 125 × 75 mm Unscented Bamboo Charcoal pop-up wallets (600 sheets) with 1 Touchless Mirror & Puff Compact (100 dedicated square sheets) at $5.28/100 with $0.00 Free US Shipping.',
      url: 'https://pleasingcare.com/product/purse-and-desk-shine-system/?attribute_system-size=700%20Sheets%20Annual%20Stock-Up%20%E2%80%94%201%20Charcoal%20Compact%20%2B%20Charcoal%206-Pack%20%28125%20%C3%97%2075%20mm%29'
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
      shortName: item.shortName,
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
      why: item.why,
      url: item.url
    };
  }

  function recommend(opts) {
    var scenario = (opts && opts.scenario) || 'everyday';
    var scent = (opts && opts.scent) || 'unscented';
    var usage = (opts && opts.usage) || 'moderate';
    var goal = (opts && opts.goal) || 'freeship';

    var sheetsPerDay = usage === 'light' ? 2 : (usage === 'heavy' ? 5 : 3);
    var primaryKey = 'sys300';
    var runnerUpKey = 'bc600';
    var singleTrialKey = 'bc100';

    if (scenario === 'mirror') {
      singleTrialKey = scent === 'greentea' ? 'compactGt' : (scent === 'rose' ? 'compactRs' : 'compactBc');
      if (scent === 'unscented') {
        primaryKey = usage === 'heavy' ? 'sys700' : 'sys300';
        runnerUpKey = 'compactStarter300';
      } else {
        primaryKey = usage === 'heavy' ? 'compactCollector3' : 'compactStarter300';
        runnerUpKey = 'sys300';
      }
    } else {
      // Single 100ct trial pack is ALWAYS a true 1-pack (100 sheets), matched by scent
      singleTrialKey = scent === 'greentea' ? 'gt100' : (scent === 'rose' ? 'rs100' : 'bc100');
      if (scenario === 'event') {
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
      } else if (scenario === 'makeup') {
        if (scent === 'mix') {
          primaryKey = 'trio600';
          runnerUpKey = 'trio300';
        } else if (scent === 'greentea') {
          primaryKey = 'gt600';
          runnerUpKey = 'duoBcGt400';
        } else if (scent === 'rose') {
          primaryKey = 'rs600';
          runnerUpKey = 'duoBcRs400';
        } else {
          primaryKey = 'bc600';
          runnerUpKey = 'sys300';
        }
      } else {
        // everyday commute, bag & office desk
        if (scent === 'mix') {
          primaryKey = usage === 'heavy' ? 'trio600' : 'trio300';
          runnerUpKey = usage === 'heavy' ? 'trio300' : 'trio600';
        } else if (scent === 'greentea') {
          primaryKey = usage === 'heavy' ? 'gt600' : 'duoBcGt400';
          runnerUpKey = usage === 'heavy' ? 'duoBcGt400' : 'gt600';
        } else if (scent === 'rose') {
          primaryKey = usage === 'heavy' ? 'rs600' : 'duoBcRs400';
          runnerUpKey = usage === 'heavy' ? 'duoBcRs400' : 'rs600';
        } else {
          primaryKey = usage === 'heavy' ? 'sys700' : 'sys300';
          runnerUpKey = 'bc600';
        }
      }
    }

    var freeShipPick = enrichItem(CATALOG[primaryKey], sheetsPerDay);
    var altFreeShipPick = enrichItem(CATALOG[runnerUpKey], sheetsPerDay);
    var singlePick = enrichItem(CATALOG[singleTrialKey], sheetsPerDay);

    var extraDelta = Math.round((freeShipPick.landedTotal - singlePick.landedTotal) * 100) / 100;
    var extraSheets = freeShipPick.sheets - singlePick.sheets;

    var selectedPrimary = goal === 'trial' ? singlePick : freeShipPick;
    var comparisonPick = goal === 'trial' ? freeShipPick : singlePick;
    var whyText = selectedPrimary.why;
    if (goal === 'trial' && scent === 'mix') {
      whyText += ' (Single 100-sheet trial packs contain one variety, so flagship Unscented Bamboo Charcoal is shown; switch to $24.95+ Free US Ship mode to mix multiple scents.)';
    }

    return {
      inputs: { scenario: scenario, scent: scent, usage: usage, goal: goal, sheetsPerDay: sheetsPerDay },
      primary: selectedPrimary,
      comparison: comparisonPick,
      freeShipWinner: freeShipPick,
      runnerUpFreeShip: altFreeShipPick,
      trialOption: singlePick,
      deltaLandedUsd: extraDelta,
      extraSheetsUnlocked: extraSheets,
      whyLine: whyText,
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
