// Character Definition: Henry Grimtidings (Wizard 4 • School of Divination)
// Built from D&D Beyond sheet (Variant Human, 2014 5e build, The Ebonveil Coast)
window.GRIMOIRE_BUILTIN_CHARACTERS = window.GRIMOIRE_BUILTIN_CHARACTERS || [];
window.GRIMOIRE_BUILTIN_CHARACTERS.push({
  id: 'henry',
  builtIn: true,
  name: 'Henry Grimtidings',
  speciesLine: 'Henry Grimtidings (Variant Human • Age 8)',
  grimoireTitle: 'OMENS & MISCHIEF',
  classBadge: 'Wizard 4 • Divination',
  campaignBadge: 'The Ebonveil Coast',
  summary: 'Cheeky, mischievous 8-year-old Divination Wizard with a cynical streak and an owl named Hedwig. Slips into unremembered trances to prophesy strangers\' deaths, then grins while slinging devastating spells.',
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
    emptyMessage: 'Hedwig ruffled her feathers—nothing matches that search. Try clearing your filters.'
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
    { id: 'bubbly', label: 'Mischief & Sass' },
    { id: 'prophecies', label: 'Death Prophecies (Trance)' },
    { id: 'wisdom', label: 'Wisdom Beyond His Years' },
    { id: 'spells', label: 'Spells & Cantrips' },
    { id: 'features', label: 'Portent, Lucky & Hedwig' },
    { id: 'fatalities', label: "How'd You Do It? (Fatalities)" },
    { id: 'campaign', label: 'Party & Road Notes' }
  ],
  defaultWhispers: [
    // Mischief & Sass
    {
      id: 'henry-bubbly-1',
      category: 'bubbly',
      tag: 'Greetings & Introductions',
      blade: 'I\'m Henry! Eight years old, smarter than most of the guards here, and this is Hedwig. Don\'t poke her unless you\'ve got spare fingers.'
    },
    {
      id: 'henry-bubbly-2',
      category: 'bubbly',
      tag: 'Dungeon Chaos',
      blade: 'Ooh, a cursed ruin! Everybody act surprised when the shady guy who hired us turns out to be lying—I\'ve got five silver riding on a trapdoor.'
    },
    {
      id: 'henry-bubbly-3',
      category: 'bubbly',
      tag: 'Ball Bearings & Pranks',
      blade: 'I\'ve got five hundred ball bearings in my pack and zero respect for pompous nobles. Just tell me which staircase he\'s walking down.'
    },
    {
      id: 'henry-bubbly-4',
      category: 'bubbly',
      tag: 'Grown-Up Logic',
      blade: 'Funny how grown-ups call it "reckless" when I light something on fire, and "a bold tactical maneuver" when they do it badly.'
    },
    {
      id: 'henry-bubbly-5',
      category: 'bubbly',
      tag: 'Grinning Before Battle',
      blade: 'Oh good, diplomacy failed! That\'s my favorite part—now nobody gets to complain when I start melting things.'
    },
    {
      id: 'henry-bubbly-6',
      category: 'bubbly',
      tag: 'Innocent Face, Wicked Intent',
      blade: 'Relax, I\'m just a harmless little kid! Nobody ever suspects the eight-year-old until their eyebrows are gone.'
    },

    // Death Prophecies (Trance -> Zero-Memory Snap-Back)
    {
      id: 'henry-proph-1',
      category: 'prophecies',
      tag: 'Tavern Bartender / Innkeeper',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Seven winters from tonight, the cellar beam above your left shoulder will snap in the frost. You will drown in spilled ale before the bells finish ringing.',
      william: '...Whoa, lost my train of thought. Anyway, you watered this cider down, didn\'t you? I can tell.'
    },
    {
      id: 'henry-proph-2',
      category: 'prophecies',
      tag: 'Arrogant Guard or Noble',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'You polish your breastplate every morning, yet it is a rusted horseshoe nail in the autumn mud that will take your leg—and the fever will take the rest by dawn.',
      william: 'What are you glaring at? If you\'re gonna charge us a gate tax, at least look less constipated about it.'
    },
    {
      id: 'henry-proph-3',
      category: 'prophecies',
      tag: 'Passing Merchant',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Do not buy the blue ribbon in the next port, goodwife. A red dog will startle your mule on the cliff road, and the sea will keep your bones.',
      william: 'Wait—why\'d she drop her basket and sprint off? Sweet, free apples! Finders keepers!'
    },
    {
      id: 'henry-proph-4',
      category: 'prophecies',
      tag: 'Cocky Bandit / Enemy',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Your breath ends in fourteen heartbeats. The last thing you hear will be an owl\'s wings and the hiss of burning iron.',
      william: 'Hey, quit waving that rusty knife around like it\'s impressive. Let\'s see how fast you run on fire!'
    },
    {
      id: 'henry-proph-5',
      category: 'prophecies',
      tag: 'Sailor / Dockworker',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'The fog on the third Tuesday of harvest smells like copper. Do not answer the lantern on the pier; what holds it has no face.',
      william: 'Huh? Why\'s that sailor crossing himself? Did Hedwig poop on his hat again? Nice shot, girl!'
    },
    {
      id: 'henry-proph-6',
      category: 'prophecies',
      tag: 'Random Townsperson',
      primaryLabel: 'The Trance (Glassy-Eyed)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Chew your roast venison carefully on your fortieth name day. A splinter of rib is already waiting for your throat.',
      william: 'Sheesh, tough crowd in this town. Everybody stares at you like you\'re haunted.'
    },
    {
      id: 'henry-proph-7',
      category: 'prophecies',
      tag: 'Questioned About a Prophecy',
      primaryLabel: 'Henry (Completely Oblivious)',
      blade: 'I said WHAT?! Oh please, stop making stuff up. If I was gonna curse somebody, I\'d definitely remember it—and I\'d charge them ten gold to undo it!'
    },

    // Wisdom Beyond His Years
    {
      id: 'henry-wis-1',
      category: 'wisdom',
      tag: 'On Fear & Courage',
      blade: 'Grown-ups pretend bravery means never being scared. That\'s garbage—half the heroes in history were terrified, they just hated losing more.'
    },
    {
      id: 'henry-wis-2',
      category: 'wisdom',
      tag: 'On Fate & Choice',
      blade: 'Everyone blames destiny when things go sideways. Destiny only hands you the dice—you\'re the idiot who kept betting on a bad hand.'
    },
    {
      id: 'henry-wis-3',
      category: 'wisdom',
      tag: 'On Lies & Secrets',
      blade: 'People always hide the dirtiest lies behind the politest voices. You don\'t need divination to spot a crook—just watch who smiles too fast.'
    },
    {
      id: 'henry-wis-4',
      category: 'wisdom',
      tag: 'On Grief & Moving On',
      blade: 'Nothing you lose ever really leaves the room. It just sits in the corner until you learn how to live around the extra chair.'
    },
    {
      id: 'henry-wis-5',
      category: 'wisdom',
      tag: 'On Power & Consequences',
      blade: 'Burning a bridge takes one spark and half a grin. Rebuilding it takes years—so make sure the people on the other side actually earned the match.'
    },

    // Spells & Cantrips
    {
      id: 'henry-spell-1',
      category: 'spells',
      tag: 'Fire Bolt (Cantrip • +5 Hit, 1d10 Fire)',
      blade: 'Catch! Oh, don\'t look so dramatic—it\'s only a *little* bit of fire.'
    },
    {
      id: 'henry-spell-2',
      category: 'spells',
      tag: 'Magic Missile (1st-Level • 3 × 1d4+1 Auto-Hit)',
      blade: 'Nice armor, genius! Too bad these don\'t care. One, two, three—right in the teeth!'
    },
    {
      id: 'henry-spell-3',
      category: 'spells',
      tag: 'Tasha\'s Caustic Brew (1st-Level • DC 13 DEX, 2d4 Acid Line)',
      blade: 'Ooh, line up nice and neat! Hold still, I wanna see if your boots melt before your belt does!'
    },
    {
      id: 'henry-spell-4',
      category: 'spells',
      tag: 'Tasha\'s Hideous Laughter (1st-Level • DC 13 WIS, Prone)',
      blade: 'Oh come on, lighten up! Here—have a giggle fit in the dirt while my friends sharpen their blades!'
    },
    {
      id: 'henry-spell-5',
      category: 'spells',
      tag: 'Mind Spike (2nd-Level • DC 13 WIS, 3d8 Psychic + Track)',
      primaryLabel: 'The Trance (Brief Flash)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'I see the silver thread behind your eyes—and I am driving a needle straight through it. Run wherever you like; I will know every step.',
      william: 'Ha! Good luck hiding now, pal—your head\'s ringing like a dinner bell in mine!'
    },
    {
      id: 'henry-spell-6',
      category: 'spells',
      tag: 'Shield (1st-Level Reaction • +5 AC -> AC 20)',
      blade: 'Nope! Missed me! Try swinging at someone your own size—oh wait, you\'d probably miss them too.'
    },
    {
      id: 'henry-spell-7',
      category: 'spells',
      tag: 'Mage Armor (1st-Level • 8 Hr, AC 15)',
      blade: 'Magic coat on. If someone\'s dumb enough to swing at an eight-year-old, they can bounce right off.'
    },
    {
      id: 'henry-spell-8',
      category: 'spells',
      tag: 'Augury (2nd-Level Ritual • Weal or Woe)',
      primaryLabel: 'The Trance (Divination)',
      secondaryLabel: 'Henry (Snaps Back)',
      blade: 'Two paths lie in the next half-hour: one smells of warm bread, the other of cold iron and red snow. Choose carefully.',
      william: 'Welp, the bones say "bad idea." Which obviously means we\'re still gonna do it, right?'
    },
    {
      id: 'henry-spell-9',
      category: 'spells',
      tag: 'Detect Magic (1st-Level Ritual • 30 ft.)',
      blade: 'Ooh, somebody\'s hiding shiny toys! Let\'s see what\'s cursed, what\'s trapped, and what\'s worth stealing.'
    },
    {
      id: 'henry-spell-10',
      category: 'spells',
      tag: 'Light / Mage Hand / Prestidigitation (Utility Cantrips)',
      blade: 'Invisible hand unties his bootlaces, glowing wand blinds him, and presto—I smell like lavender so nobody blames me. Classic.'
    },
    {
      id: 'henry-spell-11',
      category: 'spells',
      tag: 'Find Familiar (1st-Level Ritual • Summon Hedwig)',
      blade: 'Back on duty, Hedwig! Keep an eye out for ambushes, shiny coins, and anyone who looks fun to annoy.'
    },

    // Portent, Lucky & Hedwig
    {
      id: 'henry-feat-1',
      category: 'features',
      tag: 'Portent — Low Die (Force Enemy Failure)',
      primaryLabel: 'The Trance (Foresight)',
      secondaryLabel: 'Henry (Smug Grin)',
      blade: 'No. Your footing already slipped three seconds ago. You simply hadn\'t fallen yet.',
      william: 'Haha, nice try! Saw that flop coming ten minutes ago!'
    },
    {
      id: 'henry-feat-2',
      category: 'features',
      tag: 'Portent — High Die (Guarantee Success / Hit)',
      primaryLabel: 'The Trance (Foresight)',
      secondaryLabel: 'Henry (Smug Grin)',
      blade: 'Strike now. The gap in his guard opens on the next breath.',
      william: 'Boom! You\'re welcome! Don\'t forget who lined that shot up for you!'
    },
    {
      id: 'henry-feat-3',
      category: 'features',
      tag: 'Lucky Feat (3/LR Reroll)',
      blade: 'Whoa—yeah, no, let\'s pretend that didn\'t happen. Told you the universe likes me better!'
    },
    {
      id: 'henry-feat-4',
      category: 'features',
      tag: 'Arcane Recovery (Short Rest • Recover 2 Slot Levels)',
      blade: 'Give me a breather with my spellbook and I\'ll have more fireworks loaded before the grown-ups finish bandaging their scrapes.'
    },
    {
      id: 'henry-feat-5',
      category: 'features',
      tag: 'Hedwig the Owl (Flyby + Help Action)',
      blade: 'Hedwig, go ruin his haircut! Dive right at his eyes so he can\'t see what\'s coming!'
    },
    {
      id: 'henry-feat-6',
      category: 'features',
      tag: 'Divination Savant',
      blade: 'Other wizards spend weeks squinting at divination scrolls. Honestly, it\'s not even hard—they just overthink it.'
    },

    // How'd You Do It? (Fatalities)
    {
      id: 'henry-fat-1',
      category: 'fatalities',
      tag: 'Fire Bolt (Sparkly Overkill)',
      blade: 'Henry flashes a wicked grin, snaps his wand forward, and launches a searing bolt of white-hot fire straight through the enemy\'s chest—blasting a smoking crater through their armor and skidding them backward in a shower of sparks while Henry blows smoke off the wand tip.'
    },
    {
      id: 'henry-fat-2',
      category: 'fatalities',
      tag: 'Magic Missile (Three-Tap Finisher)',
      blade: 'Three razor-bright darts of arcane force whip effortlessly around cover—the first buckles the target\'s knee, the second snaps their head back, and the third punches cleanly through their brow with a sharp *crack*, dropping them dead while Henry smugly counts "One, two, three—done."'
    },
    {
      id: 'henry-fat-3',
      category: 'fatalities',
      tag: 'Tasha\'s Caustic Brew (Melting Acid Line)',
      blade: 'A thirty-foot jet of sizzling neon-green acid erupts from Henry\'s wand, soaking the target from collarbone to boots. Steel buckles and hisses into smoking slag as the caustic foam eats straight through leather and bone, collapsing them into a steaming heap while Henry smirks and mutters, "Told you it\'d melt the buckles."'
    },
    {
      id: 'henry-fat-4',
      category: 'fatalities',
      tag: 'Mind Spike (Psychic Rupture)',
      blade: 'Henry\'s eyes flash solid pale silver for a heartbeat. An invisible spear of cold psychic resonance impales the target\'s skull from a hundred feet away—their eyes go wide in silent terror, blood beads at their temples, and they crumple boneless to the stones while Henry blinks, shrugs, and asks who\'s looting the pockets.'
    },
    {
      id: 'henry-fat-5',
      category: 'fatalities',
      tag: 'Tasha\'s Hideous Laughter (Tragic Comedy Assist)',
      blade: 'Helplessly howling with uncontrollable laughter on the ground, the enemy rolls straight into the lethal finishing blow—wheezing out one last manic cackle as the light leaves their eyes, while Henry grins and remarks that at least they died in a good mood.'
    },
    {
      id: 'henry-fat-6',
      category: 'fatalities',
      tag: 'Portent-Sealed Fate',
      blade: 'With unnerving calm, eight-year-old Henry calls out a single quiet number. The enemy\'s desperate parry catches empty air, their footing betrays them at the exact heartbeat Henry foresaw, and the killing strike lands with surgical inevitability—just as the stars already wrote it.'
    },
    {
      id: 'henry-fat-7',
      category: 'fatalities',
      tag: 'Quarterstaff (Cheeky Knee-Capper)',
      blade: 'Swinging his oversized wooden quarterstaff like a battering ram, Henry cracks the staggered enemy square across the shin, sweeps their feet out from under them, and finishes them with a ruthless downward *THWACK* straight to the temple.'
    },

    // Party & Road Notes (Ready for custom campaign expansion!)
    {
      id: 'henry-camp-1',
      category: 'campaign',
      tag: 'Babysitting the Grown-Ups',
      blade: 'Sure, I\'ll "stay safe in the back"—someone\'s gotta watch you guys walk straight into obvious ambushes and bail you out.'
    },
    {
      id: 'henry-camp-2',
      category: 'campaign',
      tag: 'Making Camp',
      blade: 'Relax, Hedwig and I have first watch. Though if you snore loud enough to attract wolves, I\'m charging extra for the Fire Bolts.'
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
