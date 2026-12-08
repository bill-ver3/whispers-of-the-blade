// Character Definition: Henry Grimtidings (Wizard 4 • School of Divination)
// Built from D&D Beyond sheet (Variant Human, 2014 5e build, The Ebonveil Coast)
window.GRIMOIRE_BUILTIN_CHARACTERS = window.GRIMOIRE_BUILTIN_CHARACTERS || [];
window.GRIMOIRE_BUILTIN_CHARACTERS.push({
  id: 'henry',
  builtIn: true,
  name: 'Henry Grimtidings',
  speciesLine: 'Henry Grimtidings (Variant Human • Age 8)',
  grimoireTitle: 'OMENS & CRAYONS',
  classBadge: 'Wizard 4 • Divination',
  campaignBadge: 'The Ebonveil Coast',
  summary: 'Bubbly 8-year-old Divination Wizard with an owl named Hedwig. Casually slips into unremembered trances to prophesy strangers\' deaths, then blasts monsters with devastating spells.',
  accent: 'sapphire',
  voices: {
    primary: 'Henry',
    secondary: 'Aftermath / Trance',
    primarySingular: 'Henry Quote',
    dualLabel: 'Trance & Snap-Back',
    fatalityLabel: 'DM Kill Narration',
    addButtonLabel: 'Add Quote',
    modalTitle: 'Write in Henry\'s Spellbook',
    emptyTitle: 'Nothing in the Margin',
    emptyMessage: 'Hedwig tilted her head—nothing matches that search. Try clearing your filters.'
  },
  storageKeys: {
    customWhispers: 'grimoire_custom_henry_v1',
    battleState: 'grimoire_battle_henry_v1',
    linkedUidKey: 'grimoire_linked_uid_henry_v1'
  },
  stats: [
    { label: 'INT', value: '17 (+3)' },
    { label: 'AC', value: '12 (15 Mage Armor)' },
    { label: 'HP', value: '22' },
    { label: 'Save DC', value: '13' },
    { label: 'Spell Atk', value: '+5' },
    { label: 'Slots', value: '4×1st • 3×2nd', highlight: 'violet' }
  ],
  rosterStats: [
    { label: 'AC', value: '12/15' },
    { label: 'HP', value: '22' },
    { label: 'INT', value: '17 (+3)' },
    { label: 'DC', value: '13' },
    { label: 'Atk', value: '+5' }
  ],
  featureStrip: {
    label: 'Key Traits:',
    items: [
      { text: 'Portent (2 d20 / LR)', style: 'amber' },
      { text: 'Lucky (3 / LR)', style: 'emerald' },
      { text: 'Arcane Recovery', style: 'violet' },
      { text: 'Divination Savant', style: 'sky' },
      { text: 'Familiar: Hedwig (Owl)', style: 'default' }
    ]
  },
  categories: [
    { id: 'all', label: 'All Entries' },
    { id: 'bubbly', label: 'Bubbly 8-Year-Old' },
    { id: 'prophecies', label: 'Death Prophecies (Trance)' },
    { id: 'wisdom', label: 'Wisdom Beyond His Years' },
    { id: 'spells', label: 'Spells & Cantrips' },
    { id: 'features', label: 'Portent, Lucky & Hedwig' },
    { id: 'fatalities', label: "How'd You Do It? (Fatalities)" },
    { id: 'campaign', label: 'Party & Road Notes' }
  ],
  defaultWhispers: [
    // Bubbly 8-Year-Old
    {
      id: 'henry-bubbly-1',
      category: 'bubbly',
      tag: 'Greetings & Introductions',
      blade: 'Hi! I\'m Henry! I\'m eight and a half—well, eight and a quarter—and this is Hedwig! She\'s an owl, not a chicken, please don\'t call her a chicken because she bites.'
    },
    {
      id: 'henry-bubbly-2',
      category: 'bubbly',
      tag: 'Field Trip Energy',
      blade: 'Ooh, a creepy dungeon! Do you think there are glowing mushrooms? Or skeletons? If we find a skeleton, can I keep one of its finger bones for my pocket?'
    },
    {
      id: 'henry-bubbly-3',
      category: 'bubbly',
      tag: 'Snacks & Priorities',
      blade: 'We\'ve been walking for like a hundred hours! If we beat the bad guys really, really fast, can we stop for honey cakes? Two honey cakes?'
    },
    {
      id: 'henry-bubbly-4',
      category: 'bubbly',
      tag: 'Pocket Inventory',
      blade: 'Look what I have in my backpack! Five hundred ball bearings, a little bag of sand, a shiny rock, and four healing potions! I\'m basically prepared for anything!'
    },
    {
      id: 'henry-bubbly-5',
      category: 'bubbly',
      tag: 'Excited Before Battle',
      blade: 'Oh! Oh! They drew swords! That means we\'re allowed to do the big sparkly spells, right? Nobody tell my tutor I\'m not standing behind a desk!'
    },
    {
      id: 'henry-bubbly-6',
      category: 'bubbly',
      tag: 'Innocent Question',
      blade: 'Mister, why is your sword so dirty? If you don\'t wipe the monster goo off it gets rusty—here, hold still, I can fix it with magic!'
    },

    // Death Prophecies (Trance -> Zero-Memory Snap-Back)
    {
      id: 'henry-proph-1',
      category: 'prophecies',
      tag: 'Tavern Bartender / Innkeeper',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Seven winters from tonight, the cellar beam above your left shoulder will snap in the frost. You will drown in spilled ale before the bells finish ringing.',
      william: '...Whoa, did I blink? Hey mister, do you have warm milk? With cinnamon if you\'re not out!'
    },
    {
      id: 'henry-proph-2',
      category: 'prophecies',
      tag: 'Arrogant Guard or Noble',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'You polish your breastplate every morning, yet it is a rusted horseshoe nail in the autumn mud that will take your leg—and the fever will take the rest by dawn.',
      william: 'Ooh, shiny armor! Are you a real knight? Why are you looking at me like I stepped on your boots?'
    },
    {
      id: 'henry-proph-3',
      category: 'prophecies',
      tag: 'Passing Merchant',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Do not buy the blue ribbon in the next port, goodwife. A red dog will startle your mule on the cliff road, and the sea will keep your bones.',
      william: 'Wait—why is that lady crying? Did I drop my sandbag? Sorry, ma\'am! Have a nice day!'
    },
    {
      id: 'henry-proph-4',
      category: 'prophecies',
      tag: 'Cocky Bandit / Enemy',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Your breath ends in fourteen heartbeats. The last thing you hear will be an owl\'s wings and the hiss of burning iron.',
      william: 'Hey! Don\'t point that knife at me, that\'s super rude! Watch this!'
    },
    {
      id: 'henry-proph-5',
      category: 'prophecies',
      tag: 'Sailor / Dockworker',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'The fog on the third Tuesday of harvest smells like copper. Do not answer the lantern on the pier; what holds it has no face.',
      william: 'Look, Hedwig, a crab! A real pinch-y crab! Wait, why did that sailor just run away?'
    },
    {
      id: 'henry-proph-6',
      category: 'prophecies',
      tag: 'Random Townsperson',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Chew your roast venison carefully on your fortieth name day. A splinter of rib is already waiting for your throat.',
      william: 'Mmm, something smells delicious! Are we eating soon? My tummy is making frog noises.'
    },
    {
      id: 'henry-proph-7',
      category: 'prophecies',
      tag: 'Questioned About a Prophecy',
      primaryLabel: 'Henry (Completely Confused)',
      blade: 'I said WHAT?! No I didn\'t! That\'s gross, why would I say someone\'s going to get eaten by badgers? You guys are always teasing me because I\'m little!'
    },

    // Wisdom Beyond His Years
    {
      id: 'henry-wis-1',
      category: 'wisdom',
      tag: 'On Fear & Courage',
      blade: 'Grown-ups think being brave means not shaking. That\'s silly. My knees shake all the time—you just have to keep pointing your wand while they wobble.'
    },
    {
      id: 'henry-wis-2',
      category: 'wisdom',
      tag: 'On Fate & Choice',
      blade: 'The stars only draw the road in chalk, you know. Rain washes chalk away—and people are much louder than rain when they really decide to be.'
    },
    {
      id: 'henry-wis-3',
      category: 'wisdom',
      tag: 'On Grief & Loss',
      blade: 'Nothing that was loved ever really leaves the room. It just sits quieter in the corners, like dust in sunlight.'
    },
    {
      id: 'henry-wis-4',
      category: 'wisdom',
      tag: 'On Lies & Secrets',
      blade: 'People always hide the heaviest truths behind the loudest smiles. You don\'t even need divination to see it—you just have to watch their hands.'
    },
    {
      id: 'henry-wis-5',
      category: 'wisdom',
      tag: 'On Power & Mercy',
      blade: 'Burning something down takes one spark and half a breath. Putting it back together takes a whole lifetime. Let\'s make sure we only burn the things that truly deserve it.'
    },

    // Spells & Cantrips
    {
      id: 'henry-spell-1',
      category: 'spells',
      tag: 'Fire Bolt (Cantrip • +5 Hit, 1d10 Fire)',
      blade: 'Pew! Pew! Catch the spicy star, bad guy!'
    },
    {
      id: 'henry-spell-2',
      category: 'spells',
      tag: 'Magic Missile (1st-Level • 3 × 1d4+1 Auto-Hit)',
      blade: 'Aha! You can\'t dodge these ones! One, two, three—boop, boop, boop!'
    },
    {
      id: 'henry-spell-3',
      category: 'spells',
      tag: 'Tasha\'s Caustic Brew (1st-Level • DC 13 DEX, 2d4 Acid Line)',
      blade: 'Ewww, I made fizzing green soup! Everybody in a straight line gets a bath—don\'t get it on your shoes, it melts the buckles!'
    },
    {
      id: 'henry-spell-4',
      category: 'spells',
      tag: 'Tasha\'s Hideous Laughter (1st-Level • DC 13 WIS, Prone)',
      blade: 'Knock knock! Oh, you don\'t even have to answer—I already cast the tickle-brain spell! Heehee, look at him rolling around!'
    },
    {
      id: 'henry-spell-5',
      category: 'spells',
      tag: 'Mind Spike (2nd-Level • DC 13 WIS, 3d8 Psychic + Track)',
      primaryLabel: 'The Trance (Brief Flash)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'I see the silver thread behind your eyes—and I am driving a needle straight through it. Run wherever you like; I will know every step.',
      william: 'Whoa, my nose tingled! Anyway, he\'s glowing in my head now so he can\'t play hide-and-seek!'
    },
    {
      id: 'henry-spell-6',
      category: 'spells',
      tag: 'Shield (1st-Level Reaction • +5 AC -> AC 20)',
      blade: 'Nuh-uh! Force field! You can\'t tag me, I\'m on base!'
    },
    {
      id: 'henry-spell-7',
      category: 'spells',
      tag: 'Mage Armor (1st-Level • 8 Hr, AC 15)',
      blade: 'Invisible wizard coat—zip! Feels kinda tingly, like putting on socks fresh out of the sun.'
    },
    {
      id: 'henry-spell-8',
      category: 'spells',
      tag: 'Augury (2nd-Level Ritual • Weal or Woe)',
      primaryLabel: 'The Trance (Divination)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Two paths lie in the next half-hour: one smells of warm bread, the other of cold iron and red snow. Choose carefully.',
      william: 'Okay, my sticks fell in a smiley face—Wait, no, that\'s a frowny face. Definitely a frowny face!'
    },
    {
      id: 'henry-spell-9',
      category: 'spells',
      tag: 'Detect Magic (1st-Level Ritual • 30 ft.)',
      blade: 'Ooh, wizard goggles on! Everything sparkly glows like fireflies—hey, why is that chest glowing purple? Is it good purple or bite-y purple?'
    },
    {
      id: 'henry-spell-10',
      category: 'spells',
      tag: 'Light / Mage Hand / Prestidigitation (Utility Cantrips)',
      blade: 'Watch! Floating hand grabs the cookie jar, wand turns into a night-light, and presto—mud off my cloak! Being a wizard is the BEST!'
    },
    {
      id: 'henry-spell-11',
      category: 'spells',
      tag: 'Find Familiar (1st-Level Ritual • Summon Hedwig)',
      blade: 'Come on back, Hedwig! I brought extra little dried mice—who\'s the smartest, fluffiest scout in the whole world? You are!'
    },

    // Portent, Lucky & Hedwig
    {
      id: 'henry-feat-1',
      category: 'features',
      tag: 'Portent — Low Die (Force Enemy Failure)',
      primaryLabel: 'The Trance (Foresight)',
      secondaryLabel: 'Henry (Cheerful)',
      blade: 'No. Your footing already slipped three seconds ago. You simply hadn\'t fallen yet.',
      william: 'Ooh, oops! Looks like you tripped! Watch that pebble!'
    },
    {
      id: 'henry-feat-2',
      category: 'features',
      tag: 'Portent — High Die (Guarantee Success / Hit)',
      primaryLabel: 'The Trance (Foresight)',
      secondaryLabel: 'Henry (Cheerful)',
      blade: 'Strike now. The gap in his guard opens on the next breath.',
      william: 'Yay!! I knew you were gonna hit that! High five!'
    },
    {
      id: 'henry-feat-3',
      category: 'features',
      tag: 'Lucky Feat (3/LR Reroll)',
      blade: 'Whoa, close one! Good thing I bent down to tie my shoelace right then!'
    },
    {
      id: 'henry-feat-4',
      category: 'features',
      tag: 'Arcane Recovery (Short Rest • Recover 2 Slot Levels)',
      blade: 'Give me a snack break and a peek at my spellbook—I almost forgot the wiggly part of the spell, but now I remember!'
    },
    {
      id: 'henry-feat-5',
      category: 'features',
      tag: 'Hedwig the Owl (Flyby + Help Action)',
      blade: 'Go get \'em, Hedwig! Flap right in his face so he can\'t see! No biting his nose—okay, maybe a *tiny* nibble!'
    },
    {
      id: 'henry-feat-6',
      category: 'features',
      tag: 'Divination Savant',
      blade: 'Everyone says divination ink is super hard to copy, but the letters practically wiggle onto the page by themselves when I read them!'
    },

    // How'd You Do It? (Fatalities)
    {
      id: 'henry-fat-1',
      category: 'fatalities',
      tag: 'Fire Bolt (Sparkly Overkill)',
      blade: 'Henry hops on his tiptoes, thrusts his wand forward with a triumphant "Pew!", and launches a blinding comet of white-hot fire straight through the enemy\'s chest—blasting a smoldering crater through their armor and sending them skidding backward in a shower of embers while Henry cheers.'
    },
    {
      id: 'henry-fat-2',
      category: 'fatalities',
      tag: 'Magic Missile (Three-Tap Finisher)',
      blade: 'Three glowing darts of starlight curve playfully around obstacles like fireflies—the first shatters the target\'s kneecap, the second snaps their jaw back, and the third punches straight through their forehead with a crisp *pop*, dropping them dead while Henry counts "One, two, three!" on his fingers.'
    },
    {
      id: 'henry-fat-3',
      category: 'fatalities',
      tag: 'Tasha\'s Caustic Brew (Melting Acid Line)',
      blade: 'A thirty-foot ribbon of neon-green hissing acid erupts from Henry\'s wand, drenching the target head-to-toe. Armor buckles and sizzles away into smoking puddles as the caustic foam eats straight through leather and bone, collapsing them into a steaming heap while Henry wrinkles his nose and mutters "Ewww!"'
    },
    {
      id: 'henry-fat-4',
      category: 'fatalities',
      tag: 'Mind Spike (Psychic Rupture)',
      blade: 'Henry\'s pupils flare solid pale silver for a split second. An invisible spear of cold psychic resonance impales the target\'s mind from a hundred feet away—their eyes go wide in silent terror, blood beads from their temples, and they crumple boneless to the stones as Henry blinks and asks if anyone saw where the bad guy went.'
    },
    {
      id: 'henry-fat-5',
      category: 'fatalities',
      tag: 'Tasha\'s Hideous Laughter (Tragic Comedy Assist)',
      blade: 'Helplessly shrieking with uncontrollable laughter on the floor, the enemy rolls straight into the lethal finishing blow—still wheezing out one last manic giggle as the light leaves their eyes, while Henry claps his hands delighted that they liked his joke.'
    },
    {
      id: 'henry-fat-6',
      category: 'fatalities',
      tag: 'Portent-Sealed Fate',
      blade: 'With eerie calm, eight-year-old Henry whispers a single quiet number. The enemy\'s desperate parry catches on nothing, their balance betrays them at the exact heartbeat Henry foresaw, and the killing blow lands with surgical inevitability—just as the stars already wrote it.'
    },
    {
      id: 'henry-fat-7',
      category: 'fatalities',
      tag: 'Quarterstaff (Desperate Kid Bonk)',
      blade: 'Clutching his oversized wooden quarterstaff with both tiny hands, Henry swings with all his might straight into the staggered enemy\'s shin—cracking bone, flipping them head-over-heels onto the cobblestones with a resounding *THWACK* that knocks them out cold for good.'
    },

    // Party & Road Notes (Ready for custom campaign expansion!)
    {
      id: 'henry-camp-1',
      category: 'campaign',
      tag: 'Traveling With Grown-Ups',
      blade: 'I know I\'m the youngest, so I\'ll stay in the back like you asked—mostly! Unless Hedwig sees something cool, then I have to go look!'
    },
    {
      id: 'henry-camp-2',
      category: 'campaign',
      tag: 'Making Camp',
      blade: 'I can take first watch! Well, maybe first half of first watch. Hedwig will poke my ear if I fall asleep, I promise!'
    }
  ],
  battlePlan: {
    subtitle: 'AC 12 (15 Mage Armor) • 22 HP • +5 Spell Atk • DC 13',
    shortRestToast: 'Short Rest: Use Arcane Recovery if needed to reclaim up to 2 slot levels',
    longRestToast: 'Long Rest: All Spell Slots, Portent Dice, Lucky Points & Arcane Recovery restored',
    defaultState: {
      slots1: 4,
      slots2: 3,
      portent: 2,
      portentRolls: ['', ''],
      lucky: 3,
      arcaneRecovery: 1,
      mageArmor: 0,
      checks: {
        portentRolled: false,
        mageArmorBuff: false,
        hedwigScout: true,
        backlineSafe: true
      }
    },
    resources: [
      {
        key: 'slots1',
        type: 'pips',
        label: '1st-Level Slots',
        max: 4,
        rest: 'LR',
        subtextTemplate: '{current} / {max} Available (LR)',
        subtextClass: 'text-violet-300',
        activeClass: 'bg-violet-600/30 border-violet-400 text-violet-200 shadow-[0_0_10px_rgba(124,58,237,0.35)]'
      },
      {
        key: 'slots2',
        type: 'pips',
        label: '2nd-Level Slots',
        max: 3,
        rest: 'LR',
        subtextTemplate: '{current} / {max} Available (LR)',
        subtextClass: 'text-indigo-300',
        activeClass: 'bg-indigo-600/30 border-indigo-400 text-indigo-200 shadow-[0_0_10px_rgba(99,102,241,0.35)]'
      },
      {
        key: 'portent',
        type: 'pips',
        label: 'Portent Dice',
        max: 2,
        rest: 'LR',
        diceStateKey: 'portentRolls',
        subtextTemplate: '{current} / {max} Foreseen (LR)',
        subtextClass: 'text-amber-300',
        activeClass: 'bg-[#c9a255]/25 border-[#c9a255] text-[#c9a255]'
      },
      {
        key: 'lucky',
        type: 'pips',
        label: 'Lucky Points',
        max: 3,
        rest: 'LR',
        subtextTemplate: '{current} / {max} Luck (LR)',
        subtextClass: 'text-emerald-300',
        activeClass: 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
      },
      {
        key: 'arcaneRecovery',
        type: 'pips',
        label: 'Arcane Recovery',
        max: 1,
        rest: 'LR',
        subtextAvailable: 'Recover 2 Slot Lvls (SR)',
        subtextExpended: 'Expended (LR)',
        subtextClass: 'text-sky-300',
        activeClass: 'bg-sky-500/25 border-sky-400 text-sky-200'
      },
      {
        key: 'mageArmor',
        type: 'toggle',
        label: 'Mage Armor (8 Hr)',
        amount: 15,
        rest: 'LR',
        activeText: 'AC 15 Active (AC 20 w/ Shield)',
        inactiveText: 'AC 12 (Unarmored)',
        activeBtnText: 'Drop Armor',
        inactiveBtnText: 'Cast (AC 15)',
        linkedCheckKey: 'mageArmorBuff',
        activateToast: 'Mage Armor active: AC 15 (AC 20 with Shield)',
        clearToast: 'Mage Armor dropped (AC 12)'
      }
    ],
    checklist: [
      {
        key: 'portentRolled',
        title: 'Roll 2 Portent d20s (After Long Rest)',
        jumpQuery: 'Portent',
        descriptionHtml: 'Roll two d20s and jot them in the Portent boxes above. Save <strong>low rolls</strong> to force boss save failures and <strong>high rolls</strong> for guaranteed crits or clutch saves!'
      },
      {
        key: 'mageArmorBuff',
        title: 'Mage Armor Pre-Buff (8 Hr → AC 15)',
        jumpQuery: 'Mage Armor',
        descriptionHtml: 'Costs one 1st-level slot (non-concentration). Jumps AC from <strong>12 → 15</strong>, letting Reaction <em>Shield</em> spike you to <strong>AC 20</strong>.'
      },
      {
        key: 'hedwigScout',
        title: 'Hedwig the Owl Ready (60 ft. Flyby + Help)',
        jumpQuery: 'Hedwig',
        descriptionHtml: '120 ft. darkvision and <strong>Flyby</strong> (no Opportunity Attacks). Swoop in to use <strong>Help</strong> for free Advantage on your <em>Fire Bolt</em> or an ally\'s big strike.'
      },
      {
        key: 'backlineSafe',
        title: 'Backline Positioning & 4× Healing Potions',
        jumpQuery: 'Shield',
        descriptionHtml: 'At <strong>22 HP</strong>, stay 30–120 ft. behind the frontline with Reaction <em>Shield</em> and <strong>Lucky</strong> (3/LR) ready to cancel enemy crits.'
      }
    ],
    combatFlow: [
      {
        title: 'Turn 1 • Control or Melt',
        meta: '30 ft. • Hedwig 60 ft. Fly',
        metaClass: 'text-slate-400',
        cardBorderClass: 'border-white/10',
        badgeClass: 'bg-sky-950/80 text-sky-200 border border-sky-500/35',
        bulletsHtml: [
          `<strong class="text-parchment">Lock Down a Boss:</strong> Cast <button type="button" data-jump-query="Hideous Laughter" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition">Tasha's Hideous Laughter</button> (WIS DC 13, Prone + Incapacitated) — drop a low <button type="button" data-jump-query="Portent" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-parchment border border-amber-400/30 font-semibold cursor-pointer transition">Portent</button> die to force an automatic fail!`,
          `<strong class="text-parchment">Line AoE Acid:</strong> Catch 2+ enemies with <button type="button" data-jump-query="Caustic Brew" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-950/80 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/35 font-semibold cursor-pointer transition">Tasha's Caustic Brew</button> (30 ft. line, DEX DC 13, <strong>2d4 Acid</strong> every turn until they burn an Action wiping it off).`,
          `<strong class="text-parchment">Single-Target Spike:</strong> Cast <button type="button" data-jump-query="Mind Spike" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border border-indigo-500/35 font-semibold cursor-pointer transition">Mind Spike</button> (120 ft., WIS DC 13, <strong>3d8 Psychic</strong> + tracks fleeing/invisible foes) or auto-hit <button type="button" data-jump-query="Magic Missile" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition">Magic Missile</button> (<strong>3× 1d4+1 Force</strong> — forces 3 Concentration saves!).`
        ]
      },
      {
        title: 'Turn 2+ • Sustain & Bend Fate',
        meta: 'DC 13 • +5 Spell Atk',
        metaClass: 'text-sky-300',
        cardBorderClass: 'border-sky-500/30',
        badgeClass: 'bg-indigo-950/80 text-indigo-200 border border-indigo-400/40',
        bulletsHtml: [
          `<strong class="text-parchment">Hedwig Flyby + Fire Bolt:</strong> Have <button type="button" data-jump-query="Hedwig" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/15 text-parchment border border-white/20 font-semibold cursor-pointer transition">Hedwig</button> swoop in with <strong>Help</strong>, then sling <button type="button" data-jump-query="Fire Bolt" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-crimson/25 hover:bg-crimson/40 text-rose-200 border border-crimsonbright/40 font-semibold cursor-pointer transition">Fire Bolt</button> (<strong>+5, 1d10 Fire</strong>, 120 ft.) with Advantage while holding Concentration.`,
          `<strong class="text-parchment">Rewrite Rolls:</strong> Spend <button type="button" data-jump-query="Portent" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-parchment border border-amber-400/30 font-semibold cursor-pointer transition">Portent</button> before a pivotal roll, or spend a <button type="button" data-jump-query="Lucky" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-950/80 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/35 font-semibold cursor-pointer transition">Lucky</button> point (3/LR) to protect Concentration or reroll an enemy crit.`
        ]
      },
      {
        title: 'Emergency & Reactions',
        meta: '22 HP Survival',
        metaClass: 'text-rose-300',
        cardBorderClass: 'border-white/10',
        badgeClass: 'bg-crimson/25 text-rose-200 border border-crimsonbright/40',
        bulletsHtml: [
          `<strong class="text-parchment">Reaction Force Field:</strong> Pop <button type="button" data-jump-query="Shield" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-sky-950/80 hover:bg-sky-900 text-sky-200 border border-sky-500/35 font-semibold cursor-pointer transition">Shield</button> (+5 AC → <strong>AC 20</strong> with <em>Mage Armor</em>, immune to <em>Magic Missile</em>).`,
          `<strong class="text-parchment">Short Rest Recharge:</strong> Use <button type="button" data-jump-query="Arcane Recovery" class="quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition">Arcane Recovery</button> (1/LR) to recover two 1st-level slots or one 2nd-level slot.`
        ]
      }
    ]
  }
});
