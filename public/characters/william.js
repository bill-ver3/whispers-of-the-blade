// Character Definition: William the Younger (Warlock 5 • Hexblade)
// Registered onto window.GRIMOIRE_BUILTIN_CHARACTERS so additional character files
// can be added under public/characters/ with zero build step.
window.GRIMOIRE_BUILTIN_CHARACTERS = window.GRIMOIRE_BUILTIN_CHARACTERS || [];
window.GRIMOIRE_BUILTIN_CHARACTERS.push({
  "id": "william",
  "builtIn": true,
  "name": "William the Younger",
  "speciesLine": "William the Younger (High Elf)",
  "grimoireTitle": "WHISPERS OF THE BLADE",
  "classBadge": "Warlock 5 • Hexblade",
  "campaignBadge": "House Wolfsbane • Drakkenheim",
  "summary": "High Elf Hexblade bound to a scheming aristocratic patron blade. Frontline melee blender with AC 16 Shield, Thirsting Blade, and Eldritch Smite.",
  "accent": "crimson",
  "voices": {
    "primary": "The Blade",
    "secondary": "William",
    "primarySingular": "Patron Whisper",
    "dualLabel": "Dual-Voice Exchange",
    "fatalityLabel": "DM Kill Narration",
    "addButtonLabel": "Add Whisper",
    "modalTitle": "Bind a New Whisper",
    "emptyTitle": "No Whispers Heard",
    "emptyMessage": "The blade remains silent for that query. Try clearing your filter or search terms."
  },
  "storageKeys": {
    "customWhispers": "whispers_of_the_blade_custom_v6_shield",
    "battleState": "whispers_battle_plan_state_v6",
    "legacyCustomWhispers": "whispers_of_the_blade_custom_v5_lvl5",
    "legacyBattleState": "whispers_battle_plan_state_v5",
    "linkedUidKey": "whispers_cloud_linked_uid_v6"
  },
  "stats": [
    {
      "label": "CHA",
      "value": "18 (+4)"
    },
    {
      "label": "AC",
      "value": "16 (Shield)"
    },
    {
      "label": "Save DC",
      "value": "15"
    },
    {
      "label": "Spell / Pact Atk",
      "value": "+7"
    },
    {
      "label": "Prof",
      "value": "+3"
    },
    {
      "label": "Pact Slots",
      "value": "2 × 3rd Level",
      "highlight": "violet"
    }
  ],
  "rosterStats": [
    {
      "label": "AC",
      "value": "16"
    },
    {
      "label": "HP",
      "value": "38"
    },
    {
      "label": "CHA",
      "value": "18 (+4)"
    },
    {
      "label": "DC",
      "value": "15"
    },
    {
      "label": "Atk",
      "value": "+7"
    }
  ],
  "featureStrip": {
    "label": "5 Invocations:",
    "items": [
      {
        "text": "Pact of the Blade",
        "style": "default"
      },
      {
        "text": "Repelling Blast",
        "style": "default"
      },
      {
        "text": "Lessons of the First Ones",
        "style": "amber"
      },
      {
        "text": "Thirsting Blade",
        "style": "crimson"
      },
      {
        "text": "Eldritch Smite (4d8 + Prone)",
        "style": "violet"
      }
    ]
  },
  "categories": [
    {
      "id": "all",
      "label": "All Whispers"
    },
    {
      "id": "court",
      "label": "Court & Social"
    },
    {
      "id": "bloodlust",
      "label": "Bloodlust"
    },
    {
      "id": "protective",
      "label": "Protective"
    },
    {
      "id": "spells",
      "label": "Spells & Cantrips"
    },
    {
      "id": "features",
      "label": "Hexblade & Features"
    },
    {
      "id": "feats",
      "label": "Feats & Elven Traits"
    },
    {
      "id": "fatalities",
      "label": "How'd You Do It? (Fatalities)"
    },
    {
      "id": "factions",
      "label": "Drakkenheim Factions"
    },
    {
      "id": "cal",
      "label": "Cal"
    },
    {
      "id": "kvothe",
      "label": "Kvothe"
    },
    {
      "id": "hank",
      "label": "Hank the Pandy"
    },
    {
      "id": "party",
      "label": "Party Observations"
    }
  ],
  "defaultWhispers": [
    {
      "id": "court-1",
      "category": "court",
      "tag": "Deception & Intrigue",
      "blade": "Smile at the magistrate, my prince. Let him think you weak. It makes the throat so much easier to open later."
    },
    {
      "id": "court-2",
      "category": "court",
      "tag": "Reading the Room",
      "blade": "Observe how the noble clasps his hands. He is lying, he is terrified, and—most tragically—he has far too much blood inside his skin."
    },
    {
      "id": "court-3",
      "category": "court",
      "tag": "House Wolfsbane",
      "blade": "Let your brother Leopold play the gallant fool. True power is a quiet edge in the dark, William, and you are my finest instrument."
    },
    {
      "id": "court-4",
      "category": "court",
      "tag": "Poison & Steel",
      "blade": "Agree to his terms. Bow your head. Then, when the wine has dulled his guards, we shall introduce him to the finer points of elven craftsmanship."
    },
    {
      "id": "court-5",
      "category": "court",
      "tag": "Impatience",
      "blade": "Such tedious chatter. Tell me, William, if we were to quietly remove the talkative one, how long do you suppose it would take the others to notice?"
    },
    {
      "id": "blood-1",
      "category": "bloodlust",
      "tag": "Drawing Steel",
      "blade": "My edge grows dull with philosophy, William. Unwrap me, and let us have a more... visceral conversation."
    },
    {
      "id": "blood-2",
      "category": "bloodlust",
      "tag": "Opening Strike",
      "blade": "Look at that brigand's posture—sloppy, arrogant, unguarded. It would be an act of charity to relieve him of his pulse."
    },
    {
      "id": "blood-3",
      "category": "bloodlust",
      "tag": "Starving Edge",
      "blade": "You starve me with diplomacy, my lord. A blade of my pedigree was not forged to gather dust in a tavern room. Feed me."
    },
    {
      "id": "blood-4",
      "category": "bloodlust",
      "tag": "Heavy Armor Prey",
      "blade": "That one. The loud one in the heavy plate. His soul smells delightfully bitter. Let me taste it."
    },
    {
      "id": "blood-5",
      "category": "bloodlust",
      "tag": "Elven Supremacy",
      "blade": "Do not insult me by keeping me sheathed while lesser men draw steel. Draw me, and let me remind them why the elves are feared."
    },
    {
      "id": "prot-1",
      "category": "protective",
      "tag": "Possessive",
      "blade": "Step back, William. If that brute puts so much as a scratch on that pretty elven face, I will personally ensure his descendants feel it."
    },
    {
      "id": "prot-2",
      "category": "protective",
      "tag": "Self-Preservation",
      "blade": "You are reckless, my boy. If you die in some muddy ditch, who will appreciate my counsel? Drink your potion and let me handle the rest."
    },
    {
      "id": "prot-3",
      "category": "protective",
      "tag": "Guard Up",
      "blade": "The party uses you as a shield, William. They do not value your life as I do. Keep your guard up—and keep your hand on my hilt."
    },
    {
      "id": "prot-4",
      "category": "protective",
      "tag": "Chosen Heir",
      "blade": "I rejected your brother because he was clumsy. I chose you because you have potential. Do not embarrass me by getting killed before you bloom."
    },
    {
      "id": "prot-5",
      "category": "protective",
      "tag": "Grand Design",
      "blade": "Hush now, no need for heroics. Let the humans take the front line; your survival is infinitely more important to our grand design."
    },
    {
      "id": "spell-1",
      "category": "spells",
      "tag": "Eldritch Blast + Repelling Blast (2 Beams)",
      "blade": "Two lances of ruin now, my prince. Keep the rabble off your boots—blast them ten paces backward and let them think about their manners.",
      "william": "Stay back. Twice the warning, twice the distance."
    },
    {
      "id": "spell-2",
      "category": "spells",
      "tag": "Lightning Lure (Cantrip)",
      "blade": "Running away? How terribly rude. Come closer, darling; I haven't finished tasting you.",
      "william": "You don't get to walk away from a contract."
    },
    {
      "id": "spell-3",
      "category": "spells",
      "tag": "Prestidigitation (High Elf Cantrip)",
      "blade": "A spotless cloak and dry boots, William. Even when wading through human squalor, a son of House Wolfsbane must look the part.",
      "william": "Blood ruins good leather. Best to clean it before it sets."
    },
    {
      "id": "spell-10",
      "category": "spells",
      "tag": "Mind Sliver (Cantrip • 2d6 Psychic, -1d4 Save)",
      "blade": "Why bother piercing his plate when his mind is entirely unguarded? Drive a splinter of the East Tower behind his eyes—let him stumble before the real blow lands.",
      "william": "Saves wear on the edge. One headache now, cleaner cut next."
    },
    {
      "id": "spell-11",
      "category": "spells",
      "tag": "Spirit Shroud (3rd-Level Slot • +1d8 Dmg, No Healing)",
      "blade": "Yes... let the cold of Hallowmere bleed from my fuller. Every step they take near you will feel like drowning in winter—and no clerical parlor trick will knit their flesh back together.",
      "william": "Stay within ten paces and nothing gets back up. Simple enough."
    },
    {
      "id": "spell-12",
      "category": "spells",
      "tag": "Summon Fey (3rd-Level Slot • 1 Hr Fey Spirit)",
      "blade": "Calling one of our sharper-toothed cousins from the twilight? How delightfully practical. Let the little sprite catch the arrows meant for your ribs, my prince.",
      "william": "Just need another blade on the flank. Keep your eyes on the target, not the chatter."
    },
    {
      "id": "spell-4",
      "category": "spells",
      "tag": "Hex (1st-Level • 3rd-Level Slot)",
      "blade": "I have whispered a little rot into his bones. Watch how easily he crumbles now—and savor how his misery sharpens every strike.",
      "william": "Weakened his guard. Now we cut."
    },
    {
      "id": "spell-5",
      "category": "spells",
      "tag": "Hellish Rebuke (1st-Level Reaction)",
      "blade": "You dared to lay a filthy hand on my investment? Burn for your insolence.",
      "william": "Touch me again and see what happens."
    },
    {
      "id": "spell-6",
      "category": "spells",
      "tag": "Armor of Agathys (3rd-Level Slot • 15 Temp HP)",
      "blade": "Let them strike at you, William. The frost of the East Tower will shatter their blades—and their ribs—before a drop of your blood touches the dirt.",
      "william": "Cold keeps the noise down. Let them try."
    },
    {
      "id": "spell-7",
      "category": "spells",
      "tag": "Detect Magic (High Elf Ritual)",
      "blade": "Open your eyes to the threads beneath the surface, my boy. Humans love their little trinkets, and it pays to know who is holding a loaded wand.",
      "william": "Arcane residue. Someone's hiding a trap."
    },
    {
      "id": "spell-8",
      "category": "spells",
      "tag": "Misty Step (Fey Touched • 1/LR Free)",
      "blade": "Why walk through the mud like a peasant when the shadows will carry you straight behind his spine?",
      "william": "Blinked. Now I'm behind you."
    },
    {
      "id": "spell-9",
      "category": "spells",
      "tag": "Bless (Fey Touched • 1/LR Free)",
      "blade": "A whisper of old courtly grace to steady those clumsy mortal hands—try not to let it go to their heads.",
      "william": "Steady your aim. Make the shots count."
    },
    {
      "id": "feat-shield-1",
      "category": "features",
      "tag": "Equipped Shield (AC 14 → AC 16)",
      "blade": "A slab of wood and iron? How dreadfully ungraceful—though I suppose anything that keeps clumsy steel off that pretty elven face has its uses.",
      "william": "It stops arrows. Grace doesn't matter if you're bleeding out in the mud."
    },
    {
      "id": "feat-hex-1",
      "category": "features",
      "tag": "Thirsting Blade (Level 5 Invocation • Extra Attack)",
      "blade": "Twice now, my prince. One cut to open their guard, and the second to finish what you started—twice the taste before they even draw breath.",
      "william": "Two swings. Less time for them to swing back."
    },
    {
      "id": "feat-hex-2",
      "category": "features",
      "tag": "Eldritch Smite (Level 5 Invocation • 4d8 Force + Prone)",
      "blade": "Pour a third-circle draught of our dark into the edge, William. Shatter their ribs, flatten them into the mud, and let me feast while they squirm.",
      "william": "Saves chasing them when they try to run. Stay down."
    },
    {
      "id": "feat-hex-3",
      "category": "features",
      "tag": "Lessons of the First Ones (Invocation • Origin Feat)",
      "blade": "Older tricks than House Wolfsbane's dusty library, my boy—carved into my steel long before your ancestors climbed that mountain.",
      "william": "As long as it keeps me breathing, I don't care how old it is."
    },
    {
      "id": "feat-hex-4",
      "category": "features",
      "tag": "Hexblade's Curse (+3 Dmg • Crit 19-20 • 9 HP Heal)",
      "blade": "That one is mine. Every strike bites deeper, every flaw opens wider, and when his heart stops, I shall pour his warmth straight into your veins.",
      "william": "Marked. He won't last long."
    },
    {
      "id": "feat-hex-5",
      "category": "features",
      "tag": "Pact of the Blade (Conjure / Bond)",
      "blade": "Speak the word, and I am in your hand. Did you truly think four hundred miles of mountain road could keep me from the boy I chose?",
      "william": "Always within reach. Useful, at least."
    },
    {
      "id": "feat-hex-6",
      "category": "features",
      "tag": "Pact of the Blade (Necrotic / Psychic / Radiant Shift)",
      "blade": "Steel is so terribly pedestrian. Let us carve into his mind instead—or rot him from the inside out.",
      "william": "Normal steel won't cut this one. Shifting the edge."
    },
    {
      "id": "feat-hex-7",
      "category": "features",
      "tag": "Magical Cunning (1/LR • 1 Min Rite)",
      "blade": "Take a breath, William. One quiet minute of our little East Tower rite, and I shall refill your cup.",
      "william": "Give me a minute. Need to draw on the reserve."
    },
    {
      "id": "feat-hex-8",
      "category": "features",
      "tag": "Accursed Specter (Hexblade Lore)",
      "blade": "Waste not, want not. His soul was poorly utilized in life; let us see if it makes a more obedient servant in death.",
      "william": "Even dead, you still have work to do."
    },
    {
      "id": "feat-hex-9",
      "category": "features",
      "tag": "Armor of Hexes (Deflecting a Blow)",
      "blade": "Did you truly think I would allow such a clumsy swing to mar my wielder? Pathetic.",
      "william": "Too slow."
    },
    {
      "id": "trait-1",
      "category": "feats",
      "tag": "Fey Touched (+1 CHA • Misty Step & Bless)",
      "blade": "A lingering perfume of the Feywild clings to your bloodline, my prince. Slip between heartbeats and strike before they even turn.",
      "william": "Step in, strike, step out. Clean work."
    },
    {
      "id": "trait-2",
      "category": "feats",
      "tag": "Savage Attacker (Reroll Weapon Damage)",
      "blade": "A sloppy cut is an insult to my forging. Twist the hilt—make it hurt properly.",
      "william": "Missed the vitals. Let's fix the angle."
    },
    {
      "id": "trait-3",
      "category": "feats",
      "tag": "High Elf Lineage & 4-Hour Trance",
      "blade": "Close your eyes for four hours, my prince. Let the mortals snore like swine; I shall keep watch in the dark, just as I did in the tower.",
      "william": "Four hours is enough. Someone has to watch the perimeter."
    },
    {
      "id": "fat-spell-1",
      "category": "fatalities",
      "tag": "Mind Sliver (Psychic Cantrip)",
      "blade": "William flicks two fingers toward the target's brow, driving an invisible needle of black psychic static straight into their skull. Their nose and ears erupt in dark blood as their knees buckle, dropping them dead before they even realize they've been struck."
    },
    {
      "id": "fat-spell-2",
      "category": "fatalities",
      "tag": "Spirit Shroud (Frost/Necrotic Melee Execution)",
      "blade": "Spectral wisps of freezing mist coil off William's blade and surge into the wound as he drives the longsword through the enemy's ribs. Their veins flash black-blue with rime from the inside out, shattering their chest cavity in a silent burst of frost when he wrenches the steel free."
    },
    {
      "id": "fat-spell-3",
      "category": "fatalities",
      "tag": "Summon Fey (Tag-Team Finish)",
      "blade": "As the summoned Fey spirit blinks through the shadows in a flash of mist to slash across the enemy's hamstrings, William steps seamlessly into the opening—driving his one-handed longsword straight down through the collarbone to pin them to the stone."
    },
    {
      "id": "fat-lvl5-1",
      "category": "fatalities",
      "tag": "Thirsting Blade (Double-Strike Execution)",
      "blade": "William parries the enemy's guard open with a low, stinging slash across the ribs, then pivots seamlessly into a reverse-grip decapitating backswing before the first drop of blood hits the stones—leaving the headless torso standing for a heartbeat before crumpling."
    },
    {
      "id": "fat-lvl5-2",
      "category": "fatalities",
      "tag": "Eldritch Smite (4d8 Force & Prone Shatter)",
      "blade": "William drives the black longsword into the target's breastplate and detonates a third-level pulse of violet-black Force down the fuller. The concussive blast caves the armor inward, ruptures spine and ribs in a thunderous crack, and slams the broken body face-first into the flagstones with cratering force."
    },
    {
      "id": "fat-1",
      "category": "fatalities",
      "tag": "Longsword (Standard Slashing)",
      "blade": "William parries the enemy's desperate swing wide, steps inside their guard with clinical elven speed, and drives the ornate black blade upward beneath the chin—splitting jaw, skull, and helm in a single clean arc before flicking the gore off the fuller in a crimson crescent."
    },
    {
      "id": "fat-2",
      "category": "fatalities",
      "tag": "Longsword (Necrotic Shift)",
      "blade": "The elven steel drinks the light as William buries it to the crossguard in the target's chest. Black veins spiderweb outward from the wound in seconds, withering flesh to gray parchment and collapsing the ribcage inward into dry dust before the corpse even hits the floor."
    },
    {
      "id": "fat-3",
      "category": "fatalities",
      "tag": "Longsword (Psychic Shift)",
      "blade": "The blade passes through armor and flesh without drawing a single drop of blood—yet the target's eyes roll white as an invisible shockwave liquifies their mind from within, leaving them standing upright for three silent heartbeats before toppling stiff as a felled timber."
    },
    {
      "id": "fat-4",
      "category": "fatalities",
      "tag": "Longsword (Radiant Shift)",
      "blade": "Seized by blinding white-gold fire, the dark blade cleaves diagonally from collarbone to hip. The heat cauterizes the bisected halves mid-fall, leaving a smoking, ash-rimmed silhouette suspended in the air for a fraction of a second before both pieces thud apart."
    },
    {
      "id": "fat-5",
      "category": "fatalities",
      "tag": "Sickle (Nick / Off-Hand Close-Quarters)",
      "blade": "Stepping into a clinch, William hooks the curved steel behind the enemy's knee to drop them to one level, then drags the crescent edge across their throat in a tight, brutal backhand—opening the carotid in a pressurized arterial spray before stepping cleanly out of the puddle."
    },
    {
      "id": "fat-6",
      "category": "fatalities",
      "tag": "Eldritch Blast + Repelling Blast",
      "blade": "William snaps two fingers forward, firing a jagged lance of crackling force straight through the center of the enemy's sternum. The impact punches a fist-sized cavity clean through their spine and hurls the hollowed-out body ten feet backward, slamming it dead against the stone."
    },
    {
      "id": "fat-7",
      "category": "fatalities",
      "tag": "Lightning Lure",
      "blade": "A whip of blinding blue arc-lightning lashes out, coiling around the fleeing enemy's neck and yanking them violently onto the outstretched point of William's longsword—cooking their insides with ten thousand volts as the blade impales them through the heart."
    },
    {
      "id": "fat-8",
      "category": "fatalities",
      "tag": "Hex (Finishing Strike)",
      "blade": "As William's strike lands, the creeping shadow-curse gnawing at the enemy's bones detonates inward. Their joints snap backward simultaneously and dark smoke pours from their eyes and mouth as their own vitality is violently wrenched out of their chest."
    },
    {
      "id": "fat-9",
      "category": "fatalities",
      "tag": "Hellish Rebuke (Reaction Kill)",
      "blade": "The moment the attacker's weapon grazes William, he points a single gloved finger at their chest. Hellfire erupts inside their ribcage, blowing their armor plates outward in a shower of molten slag and charred bone before they even finish their swing."
    },
    {
      "id": "fat-10",
      "category": "fatalities",
      "tag": "Armor of Agathys (Thorns Kill)",
      "blade": "The enemy's weapon bites into the spectral rime coating William's cloak—and shatters into jagged shrapnel. A razor-sharp lance of black-blue frost erupts from William's chest straight through the attacker's visor, freezing their brain solid and dropping them like a stone statue."
    },
    {
      "id": "fac-1",
      "category": "factions",
      "tag": "The Hooded Lanterns • Sympathetic (Negotiations)",
      "blade": "Desperate soldiers clinging to a dead crown, my prince. Still, desperate men pay their debts in coin and safe passage—and they bleed for our cause first.",
      "william": "You're holding the walls while everyone else loots the rubble. Tell me what needs clearing, and we'll talk terms."
    },
    {
      "id": "fac-2",
      "category": "factions",
      "tag": "The Hooded Lanterns • Sympathetic (Field & Backroom)",
      "blade": "Let Petra and Ansom think you share their noble duty, William. A steady ally at the city gates makes smuggling our prizes out infinitely cleaner.",
      "william": "House Wolfsbane knows how to hold a perimeter. Keep our flanks covered and we'll handle the monsters inside the Haze."
    },
    {
      "id": "fac-3",
      "category": "factions",
      "tag": "Followers of the Falling Fire • Skeptical (Negotiations)",
      "blade": "Fanatics shoving glowing poison stones into their own chests? Revolting. Their souls taste like scorched glass—do not drink their sacraments, my boy.",
      "william": "Keep your sermons and your delerium shards to yourselves. I'm here for steel and coin, not salvation."
    },
    {
      "id": "fac-4",
      "category": "factions",
      "tag": "Followers of the Falling Fire • Skeptical (Field & Backroom)",
      "blade": "Lucretia Mathias smiles like a woman who has already planned everyone's funeral. Nod politely, take their maps, and keep your hand on my hilt.",
      "william": "People who welcome mutations usually turn into something I get paid to put down. Watch them closely."
    },
    {
      "id": "fac-5",
      "category": "factions",
      "tag": "The Queen's Men • Distrustful (Negotiations)",
      "blade": "Gutter rats wearing stolen crowns. Every smile in Buckledown Row hides a poisoned stiletto—though I confess, their throats are delightfully easy to justify.",
      "william": "Save the charm. Put the gold on the table first, and keep both hands where I can see them."
    },
    {
      "id": "fac-6",
      "category": "factions",
      "tag": "The Queen's Men • Distrustful (Field & Backroom)",
      "blade": "The Queen of Thieves plays the same game I do, William, only sloppier. Never sign her contracts, and never turn your back on her lieutenants.",
      "william": "I don't trust anyone who hides behind ten masks. One double-cross and we cut ties—permanently."
    },
    {
      "id": "fac-7",
      "category": "factions",
      "tag": "Amethyst Academy • Indifferent (Negotiations)",
      "blade": "Tower-bound wizards hoarding purple rocks like greedy crows. Useful buyers if we find trinkets we do not care to keep, nothing more.",
      "william": "You want delerium, we want coin and gear. No lectures, no politics—just a clean transaction."
    },
    {
      "id": "fac-8",
      "category": "factions",
      "tag": "Amethyst Academy • Indifferent (Field & Backroom)",
      "blade": "Let them play their continental mage-games, my prince. So long as their wards do not pry into my origins, we have no quarrel.",
      "william": "Mages clean up their own messes when experiments go wrong. Pay the rate and we'll clear your lab."
    },
    {
      "id": "fac-9",
      "category": "factions",
      "tag": "Knights of the Silver Order • Indifferent (Negotiations)",
      "blade": "Self-righteous tin cans marching into a crater to burn everything they cannot understand. Tedious company, though their plate armor rings nicely.",
      "william": "We're hunting the same abominations in the ruins. Stay out of our way and we'll stay out of yours."
    },
    {
      "id": "fac-10",
      "category": "factions",
      "tag": "Knights of the Silver Order • Indifferent (Field & Backroom)",
      "blade": "Keep me wrapped in oilcloth when their paladins squint too closely, William. Zealots lack the nuance to appreciate fine elven craftsmanship.",
      "william": "I don't care about Elyria or your crusade. Point us at the beasts and keep your inquisitors off our backs."
    },
    {
      "id": "cal-1",
      "category": "cal",
      "tag": "Stoic Ranger",
      "blade": "A quiet human. Rare, and mildly refreshing. Keep him downwind of our enemies, William—his arrows make a lovely appetizer before I take the main course."
    },
    {
      "id": "cal-2",
      "category": "cal",
      "tag": "Vanguard",
      "blade": "Look at how he watches the treeline. He expects an ambush. Good. Let him take the first arrow so you do not have to."
    },
    {
      "id": "cal-3",
      "category": "cal",
      "tag": "Tracker",
      "blade": "The ranger speaks little, which means he is either wise or entirely empty-headed. Either way, he knows how to find things that bleed. Use him."
    },
    {
      "id": "cal-4",
      "category": "cal",
      "tag": "Sheepdog",
      "blade": "Do not let his brooding fool you, my prince. He is merely a sheepdog. Useful for keeping the wolves at bay, though entirely lacking in ambition."
    },
    {
      "id": "kvothe-1",
      "category": "kvothe",
      "tag": "Brash Mage",
      "blade": "Ah, the little sparks-and-smoke boy is puffing out his chest again. Stand three paces behind him, William; humans who play with fire rarely notice when they are about to singe their allies."
    },
    {
      "id": "kvothe-2",
      "category": "kvothe",
      "tag": "Meat Shield by Ego",
      "blade": "So much noise, so much pride, and only a few decades of life to spend it all. Flatter his ego, my boy. Let him burn his spells on the rabble while we save our strength for the true threats."
    },
    {
      "id": "kvothe-3",
      "category": "kvothe",
      "tag": "Distraction",
      "blade": "He thinks himself a master of the arcane because he can conjure a parlor trick. Do not correct him—an overconfident wizard makes a marvelous distraction."
    },
    {
      "id": "kvothe-4",
      "category": "kvothe",
      "tag": "Sidestep",
      "blade": "Watch the mage closely. If his bravado lures a blade toward your ribs, I expect you to step aside and let him catch it himself."
    },
    {
      "id": "hank-1",
      "category": "hank",
      "tag": "Seedy Fighter",
      "blade": "Now this one I like. No tedious honor, no noble posturing—just a pleasant willingness to wade into the mud. Follow his lead into the dark alleys, William; the best meals are always found in the gutter."
    },
    {
      "id": "hank-2",
      "category": "hank",
      "tag": "Cheap Ale & Steel",
      "blade": "He drifts like a leaf on a foul stream, yet he knows where the throats are softest. Keep him well-funded with cheap ale, and he will happily stand between you and whatever crawls out of the tavern."
    },
    {
      "id": "hank-3",
      "category": "hank",
      "tag": "Blunt Instrument",
      "blade": "A creature of base appetites, much like myself, though with far less refinement. Let him start the brawl, my prince, and we shall quietly finish it."
    },
    {
      "id": "hank-4",
      "category": "hank",
      "tag": "Low Company",
      "blade": "I do not care for the company he keeps, William—their souls taste of cheap gin and desperation—but they are remarkably easy to kill without anyone important noticing."
    },
    {
      "id": "party-1",
      "category": "party",
      "tag": "Mortal Pawns",
      "blade": "Humans burn so brightly and so briefly, William. Do not grow overly attached to these pets; simply ensure they absorb the blows meant for you."
    },
    {
      "id": "party-2",
      "category": "party",
      "tag": "Battle Formation",
      "blade": "Let the fighter take the front, the ranger take the flanks, and the little wizard make a spectacle of himself. You and I shall wait for the chaos, and then we shall dine."
    }
  ],
  "battlePlan": {
    "subtitle": "AC 16 (Shield) • 38 HP • +7 Hit • DC 15",
    "shortRestToast": "Short Rest: Pact Slots & Hexblade's Curse restored",
    "longRestToast": "Long Rest: All slots, feats, and curses restored",
    "defaultState": {
      "pactSlots": 2,
      "curse": 1,
      "cunning": 1,
      "misty": 2,
      "bless": 1,
      "tempHp": 0,
      "checks": {
        "shieldEquipped": true,
        "pactBond": true,
        "agathysBuff": false,
        "partyFormation": false
      }
    },
    "resources": [
      {
        "key": "pactSlots",
        "type": "pips",
        "label": "Pact Slots (3rd Lvl)",
        "max": 2,
        "rest": "SR",
        "subtextTemplate": "{current} / {max} Available (SR)",
        "subtextClass": "text-violet-300",
        "activeClass": "bg-violet-600/30 border-violet-400 text-violet-200 shadow-[0_0_10px_rgba(124,58,237,0.35)]"
      },
      {
        "key": "curse",
        "type": "pips",
        "label": "Hexblade's Curse",
        "max": 1,
        "rest": "SR",
        "subtextTemplate": "{current} / {max} Available (SR)",
        "subtextClass": "text-rose-300",
        "activeClass": "bg-crimson/40 border-crimsonbright text-rose-200 shadow-[0_0_10px_rgba(196,43,63,0.35)]"
      },
      {
        "key": "cunning",
        "type": "pips",
        "label": "Magical Cunning",
        "max": 1,
        "rest": "LR",
        "subtextAvailable": "1 / 1 Available (LR)",
        "subtextExpended": "Expended (LR)",
        "subtextClass": "text-slate-400",
        "activeClass": "bg-[#c9a255]/25 border-[#c9a255] text-[#c9a255]",
        "onExpendRestore": {
          "targetKey": "pactSlots",
          "targetMax": 2,
          "amount": 1,
          "toast": "Magical Cunning: +1 Pact Slot restored"
        }
      },
      {
        "key": "misty",
        "type": "pips",
        "label": "Free Misty Step",
        "max": 2,
        "rest": "LR",
        "subtextTemplate": "{current} / {max} (Fey + Elf • LR)",
        "subtextClass": "text-sky-300",
        "activeClass": "bg-sky-500/25 border-sky-400 text-sky-200"
      },
      {
        "key": "bless",
        "type": "pips",
        "label": "Free Bless",
        "max": 1,
        "rest": "LR",
        "subtextTemplate": "{current} / {max} (Fey Touched • LR)",
        "subtextClass": "text-amber-300",
        "activeClass": "bg-amber-500/25 border-amber-400 text-parchment"
      },
      {
        "key": "tempHp",
        "type": "toggle",
        "label": "Armor of Agathys",
        "amount": 15,
        "rest": "LR",
        "activeText": "15 Temp HP (15 Cold Thorns)",
        "inactiveText": "0 Temp HP",
        "activeBtnText": "Clear Temp HP",
        "inactiveBtnText": "+15 Temp HP",
        "linkedCheckKey": "agathysBuff",
        "activateToast": "Armor of Agathys active: +15 Temp HP",
        "clearToast": "Armor of Agathys cleared"
      }
    ],
    "checklist": [
      {
        "key": "shieldEquipped",
        "title": "Shield Equipped (AC 16) & Component Hands",
        "jumpQuery": "Equipped Shield",
        "descriptionHtml": "Shield equipped (+2 AC -&gt; <strong>AC 16</strong>) alongside one-handed Pact Longsword (<strong>Sap</strong>). <em>Spirit Shroud</em>, <em>Mind Sliver</em>, <em>Hexblade's Curse</em>, and <em>Misty Step</em> are Verbal-only and cast freely with both hands full!"
      },
      {
        "key": "pactBond",
        "title": "Pact Weapon Bond & Sap Mastery",
        "jumpQuery": "Pact of the Blade",
        "descriptionHtml": "Longsword bonded (+7 to hit, 1d8+4 CHA). Hits inflict <strong>Sap</strong> (Disadvantage on enemy's next attack)."
      },
      {
        "key": "agathysBuff",
        "title": "Armor of Agathys Pre-Buff (1 Hr)",
        "jumpQuery": "Armor of Agathys",
        "descriptionHtml": "3rd-level slot (non-concentration): <strong>15 Temp HP</strong> + <strong>15 Cold thorns</strong> on melee hits—vital frontline buffer on top of your <strong>AC 16 (Shield)</strong>."
      },
      {
        "key": "partyFormation",
        "title": "Party Formation & Flanking",
        "jumpQuery": "Battle Formation",
        "descriptionHtml": "<strong>Hank</strong> holds frontline, <strong>Cal</strong> covers flanks/ranged lanes, <strong>Kvothe</strong> draws fire while you pick high-value targets."
      }
    ],
    "combatFlow": [
      {
        "title": "Turn 1 • Mark & Engage",
        "meta": "30 ft. Speed",
        "metaClass": "text-slate-400",
        "cardBorderClass": "border-white/10",
        "badgeClass": "bg-[#c9a255]/20 text-[#c9a255] border border-[#c9a255]/40",
        "bulletsHtml": [
          "<strong class=\"text-parchment\">Bonus Action (Melee Blender):</strong> Cast <button type=\"button\" data-jump-query=\"Spirit Shroud\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Spirit Shroud</button> — Verbal-only (works with sword &amp; shield in hand!), <strong>+1d8 Radiant/Necrotic/Cold</strong> on every hit within 10 ft. and stops enemy healing.",
          "<strong class=\"text-parchment\">Bonus Action (Boss/Priority):</strong> Trigger <button type=\"button\" data-jump-query=\"Hexblade's Curse\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Hexblade's Curse</button> (crit on <strong>19–20</strong>, <strong>+3 dmg</strong> per hit, heal <strong>9 HP</strong> on kill) or <button type=\"button\" data-jump-query=\"Hex\" data-jump-word=\"true\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Hex</button>.",
          "<strong class=\"text-parchment\">Action (Melee / Ranged / Summon):</strong> Take 2× Longsword swings via <button type=\"button\" data-jump-query=\"Thirsting Blade\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-crimson/25 hover:bg-crimson/40 text-rose-200 border border-crimsonbright/40 font-semibold cursor-pointer transition\">Thirsting Blade</button>, conjure <button type=\"button\" data-jump-query=\"Summon Fey\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Summon Fey</button> (1 hr duration, +7 to hit, <strong>2d6+6 dmg</strong> + Fey Step), fire <button type=\"button\" data-jump-query=\"Mind Sliver\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Mind Sliver</button> (DC 15 Int save, <strong>2d6 Psychic</strong> &amp; <strong>-1d4 next save</strong> to set up Kvothe), or fire 2× <button type=\"button\" data-jump-query=\"Eldritch Blast\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-950/80 hover:bg-violet-900 text-violet-200 border border-violet-500/35 font-semibold cursor-pointer transition\">Eldritch Blast</button> beams."
        ]
      },
      {
        "title": "Turn 2+ • Melee Blender & Nova",
        "meta": "Crit 19–20",
        "metaClass": "text-rose-300",
        "cardBorderClass": "border-crimsonbright/30",
        "badgeClass": "bg-crimson/30 text-rose-200 border border-crimsonbright/45",
        "bulletsHtml": [
          "<strong class=\"text-parchment\">Two Pact Attacks (+7):</strong> Each hit deals <code class=\"px-1 py-0.5 rounded bg-obsidian text-parchment\">1d8+4</code> (+1d8 <em>Spirit Shroud</em>, +3 Cursed, +1d6 <em>Hex</em>) and applies <strong>Sap</strong> (Disadvantage on their next attack), plus your Fey Spirit's attack if active.",
          "<strong class=\"text-parchment\">Optimize &amp; Shift:</strong> Use <button type=\"button\" data-jump-query=\"Savage Attacker\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-parchment border border-amber-400/30 font-semibold cursor-pointer transition\">Savage Attacker</button> (1/turn reroll 1d8) and shift blade damage to <strong>Necrotic, Psychic, or Radiant</strong> to bypass resistances.",
          "<strong class=\"text-parchment\">Nova Finish:</strong> On a <strong>19–20 crit</strong> or flying/priority target, detonate <button type=\"button\" data-jump-query=\"Eldritch Smite\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-violet-600/30 hover:bg-violet-600/45 text-violet-200 border border-violet-400/45 font-semibold cursor-pointer transition\">Eldritch Smite</button> for <strong>+4d8 Force</strong> (<strong>8d8 on crit</strong>) + <strong>automatic Prone</strong> (no save, Huge or smaller)."
        ]
      },
      {
        "title": "Emergency & Reactions",
        "meta": "AC 16 + Sap Survival",
        "metaClass": "text-slate-400",
        "cardBorderClass": "border-white/10",
        "badgeClass": "bg-sky-950/80 text-sky-200 border border-sky-500/35",
        "bulletsHtml": [
          "<strong class=\"text-parchment\">Reaction Punish:</strong> When hit in melee (especially with <em>Armor of Agathys</em> active), unleash <button type=\"button\" data-jump-query=\"Hellish Rebuke\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-crimson/25 hover:bg-crimson/40 text-rose-200 border border-crimsonbright/40 font-semibold cursor-pointer transition\">Hellish Rebuke</button> (DC 15 Dex save, <strong>4d10 Fire</strong> at 3rd level).",
          "<strong class=\"text-parchment\">Escape Hatch:</strong> With <strong>AC 16 + Sap Disadvantage</strong>, enemies struggle to land hits; if surrounded at <strong>38 HP</strong>, burn a free <button type=\"button\" data-jump-query=\"Misty Step\" class=\"quick-jump-btn inline-flex items-center px-2 py-0.5 rounded-md bg-sky-950/80 hover:bg-sky-900 text-sky-200 border border-sky-500/35 font-semibold cursor-pointer transition\">Misty Step</button> (Verbal-only—casts cleanly with sword &amp; shield in hand!)."
        ]
      }
    ]
  }
});
