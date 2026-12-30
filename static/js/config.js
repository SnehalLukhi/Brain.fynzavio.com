// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23396527670',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'fynzavio.com_reward',
        interstitial: 'fynzavio.com_inter',
        anchor: 'fynzavio.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'fynzavio.com_d1',
        bfg_quiz_home: 'fynzavio.com_d2',
        bfg_quiz_start: 'fynzavio.com_d2',
        bfg_result: 'fynzavio.com_d3',
        bfg_content: 'fynzavio.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
