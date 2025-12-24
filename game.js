/* --- HERO STATS & METADATA --- */
/* HP INCREASED BY 10 FOR ALL */
const BASE_STATS = {
    paladin: { hp: 70, maxHand: 8, burn: 'hp', desc: "Passive: Overheal(50%) becomes Shield.", strongVs: "Assassin (Shields)", weakVs: "Vampire (Pierce)" },
    mage: { hp: 70, maxHand: 8, burn: 'mana', desc: "Passive: Ignite & AoE Spells.", strongVs: "Engineer (AoE destroys turrets)", weakVs: "Paladin (Cleanse)" },
    vampire: { hp: 70, maxHand: 8, burn: 'hp', desc: "Passive: Steals Max Mana.", strongVs: "Lumberjack (Sustain)", weakVs: "Mage (Burst)" },
    pirate: { hp: 65, maxHand: 8, burn: 'hp', desc: "Passive: Curses Opponent Deck.", strongVs: "Highroller (Clogs Deck)", weakVs: "Speedster (Too Fast)" },
    speedster: { hp: 45, maxHand: 10, burn: 'mana', desc: "Passive: Speed. >5 Cards/Turn = Exhausted (2 Turns).", strongVs: "Lumberjack (Dodge)", weakVs: "Mage (Spells Hit)" },
    lumberjack: { hp: 60, maxHand: 8, burn: 'hp', desc: "Passive: Immune to Freeze. Rage Mechanic.", strongVs: "Mage (Immune Freeze)", weakVs: "Vampire (Sustain)" },
    assassin: { hp: 55, maxHand: 8, burn: 'hp', desc: "Passive: Stealth & Poison.", strongVs: "Mage (Burst)", weakVs: "Paladin (Shield/Cleanse)" },
    prince: { hp: 60, maxHand: 8, burn: 'mana', desc: "Passive: Parry & Counter.", strongVs: "Assassin (Parry)", weakVs: "Lumberjack (Debt)" },
    highroller: { hp: 55, maxHand: 10, burn: 'mana', desc: "Passive: RNG Jackpots.", strongVs: "Prince (Chaos)", weakVs: "Pirate (Curses)" },
    goblin: { hp: 50, maxHand: 10, burn: 'hp', desc: "Passive: Steals Abilities.", strongVs: "Highroller (Steals Luck)", weakVs: "Speedster (Misses)" },
    necromancer: { hp: 60, maxHand: 8, burn: 'mana', desc: "Passive: Heals from Enemy Poison. Cleanse from Fire.", strongVs: "Assassin (Heals Poison)", weakVs: "Mage (AoE kills Troops)" },
    minotaur: { hp: 55, maxHand: 8, burn: 'hp', desc: "Passive: Enchiridion (Infinite Mana/Glass Cannon).", strongVs: "Paladin (Shield Break)", weakVs: "Assassin (Low HP)" },
    zombieking: { hp: 60, maxHand: 8, burn: 'hp', desc: "Passive: Spawns Zombies. Weak to PNSH.", strongVs: "Prince (Swarm)", weakVs: "Pirate (PNSH)" },
    ghost: { hp: 45, maxHand: 8, burn: 'mana', desc: "Passive: Immune to DoT. 15 Haunts = Win.", strongVs: "Mage (Immunity)", weakVs: "Paladin (Purify)" },
    engineer: { hp: 65, maxHand: 8, burn: 'mana', desc: "Passive: Builds Turrets & Traps.", strongVs: "Minotaur (Traps)", weakVs: "Mage (AoE)" },
    jester: { hp: 55, maxHand: 10, burn: 'mana', desc: "Passive: Chaos. Buffs/Debuffs Randomly.", strongVs: "Minotaur (Unpredictable)", weakVs: "Highroller (Better RNG)" }
};

/* --- RARITY VALUES --- */
const RARITY_VAL = { "bronze": 1, "silver": 2, "gold": 3, "purple": 4, "red": 5, "green": 6 };

/* --- CARD DATABASE --- */
const DECKS = {
    // FIXED NECROMANCER DECK
    necromancer: [
        { name: "Bone Dagger", rarity: "bronze", cost: 1, img: "assets/dagger.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Dark Pact", rarity: "bronze", cost: 0, img: "assets/skull.png", text: "Take 3 Dmg. Gain 2 Mana.", effect: (g,u,t) => { g.dealDmg(u,3,u,true); u.cp+=2; } },
        { name: "Raise Skeleton", rarity: "silver", cost: 2, img: "assets/skull.png", text: "Spawn Skeleton (8 HP, 2 Dmg).", effect: (g,u,t) => g.spawnMinion(u, "Skeleton", 8, 2, "normal") },
        { name: "Plague Touch", rarity: "silver", cost: 1, img: "assets/poison.png", text: "Apply 2 Poison.", effect: (g,u,t) => g.addStatus(t, 'poison', 2) },
        { name: "Raise Zombie", rarity: "gold", cost: 3, img: "assets/skull.png", text: "Spawn Zombie (10 HP, Psn).", effect: (g,u,t) => g.spawnMinion(u, "Zombie", 10, 2, "poison") },
        { name: "Soul Siphon", rarity: "gold", cost: 2, img: "assets/potion.png", text: "Deal 5 Dmg. Heal 5.", effect: (g,u,t) => { g.dealDmg(t,5,u); g.heal(u,5); } },
        { name: "Summon Hell Hound", rarity: "purple", cost: 4, img: "assets/fire.png", text: "Spawn Hell Hound (12 HP, Fire).", effect: (g,u,t) => g.spawnMinion(u, "Hell Hound", 12, 3, "fire") },
        { name: "Grim Scythe", rarity: "purple", cost: 3, img: "assets/axe.png", text: "Deal 8 Dmg (AoE).", aoe:true, effect: (g,u,t) => g.dealDmg(t,8,u,true) },
        { name: "DEATH BREATH", rarity: "red", cost: 5, img: "assets/smoke.png", text: "ULT: Deal 20 Dmg + 5 Poison.", effect: (g,u,t) => { g.dealDmg(t,20,u); g.addStatus(t,'poison',5); } },
        { name: "UNDEAD ARMY", rarity: "green", cost: 8, img: "assets/skull.png", text: "MYTHIC: Fill board with Skeletons.", effect: (g,u,t) => { while(u.minions.length<4) g.spawnMinion(u, "Skeleton", 8, 2, "normal"); } }
    ],
    jester: [
        { name: "Slapstick", rarity: "bronze", cost: 1, img: "assets/strike.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Juggling", rarity: "silver", cost: 1, img: "assets/card.png", text: "Shuffle both decks.", effect: (g,u,t) => { u.deck.sort(()=>Math.random()-0.5); t.deck.sort(()=>Math.random()-0.5); g.flash("SHUFFLED!", "pink"); } },
        { name: "Wild Magic", rarity: "gold", cost: 2, img: "assets/magic.png", text: "Give Enemy Debuff, Self Buff.", effect: (g,u,t) => { 
            const debuffs=['poison','ignite','frozen','vulnerable','exhaust'];
            const buffs=['shield','cp','evasion'];
            let db = debuffs[Math.floor(Math.random()*debuffs.length)];
            let b = buffs[Math.floor(Math.random()*buffs.length)];
            
            if(db==='frozen') t.status.frozen=1;
            else if(db==='exhaust') t.status.exhaust=2;
            else if(db==='vulnerable') t.status.vulnerable=2;
            else g.addStatus(t, db, 2);

            if(b==='shield') u.status.shield+=5;
            else if(b==='cp') u.cp+=3;
            else u.status.evasion=true;
            g.flash("CHAOS!", "purple");
        }},
        { name: "Manic Laugh", rarity: "purple", cost: 3, img: "assets/skull.png", text: "Deal 12 Dmg. Self Exhaust.", effect: (g,u,t) => { g.dealDmg(t,12,u); u.status.exhaust=2; } },
        { name: "Present", rarity: "purple", cost: 3, img: "assets/bag.png", text: "Draw 5. Heal Enemy 7.", effect: (g,u,t) => { for(let i=0;i<5;i++)g.draw(u); g.heal(t,7); } },
        { name: "Switcheroo", rarity: "red", cost: 4, img: "assets/eye.png", text: "ULT: Swap 1 Random Card with Enemy.", effect: (g,u,t) => { 
            if(u.hand.length>0 && t.hand.length>0) {
                let ui = Math.floor(Math.random()*u.hand.length);
                let ti = Math.floor(Math.random()*t.hand.length);
                let temp = u.hand[ui]; u.hand[ui] = t.hand[ti]; t.hand[ti] = temp;
                g.flash("SWAPPED!", "pink");
            }
        }},
        { name: "JACK IN BOX", rarity: "green", cost: 0, img: "assets/bomb.png", text: "MYTHIC: Heal Enemy 20. Gain their Shield. 100 Dmg in 5 Turns.", effect: (g,u,t) => { 
            g.heal(t, 20); u.status.shield += t.status.shield; u.status.jesterBomb = 5; g.flash("TICK TOCK...", "red"); 
        }}
    ],
    lumberjack: [
        { name: "Chop", rarity: "bronze", cost: 1, img: "assets/strike.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Timber", rarity: "bronze", cost: 2, img: "assets/axe.png", text: "Deal 6 Dmg.", effect: (g,u,t) => g.dealDmg(t, 6, u) },
        { name: "Buckler", rarity: "silver", cost: 1, img: "assets/shield.png", text: "Gain 2 Shield.", effect: (g,u,t) => { u.status.shield += 2; g.flash("SHIELD +2", "#ccc"); } },
        { name: "Rage", rarity: "silver", cost: 3, img: "assets/fire.png", text: "Next Turn: +6 Mana, +2 Dmg to attacks.", effect: (g,u,t) => { u.nextTurnMana += 6; u.nextTurnDmg += 2; g.flash("RAGING!", "red"); } },
        { name: "Frost Axe", rarity: "gold", cost: 2, img: "assets/ice.png", text: "Deal 4 Dmg. Apply Frozen.", effect: (g,u,t) => { g.dealDmg(t, 4, u); t.status.frozen = 1; } },
        { name: "Shatter", rarity: "gold", cost: 2, img: "assets/ice.png", text: "Deal 5 Dmg. +5 if Frozen.", effect: (g,u,t) => g.dealDmg(t, t.status.frozen ? 10 : 5, u) },
        { name: "Heavy Swing", rarity: "purple", cost: 3, img: "assets/hammer.png", text: "Deal 12 Damage.", effect: (g,u,t) => g.dealDmg(t, 12, u) },
        { name: "Avalanche", rarity: "purple", cost: 3, img: "assets/ice.png", text: "Deal 5 Dmg (AoE) + Freeze.", aoe:true, effect: (g,u,t) => { g.dealDmg(t, 5, u, true); t.status.frozen=1; } },
        { name: "EARTHQUAKE", rarity: "red", cost: 5, img: "assets/hammer.png", text: "ULT: Deal 20 Dmg. (AoE)", aoe: true, effect: (g,u,t) => g.dealDmg(t, 20, u, true) },
        { name: "WORLD TREE", rarity: "green", cost: 8, img: "assets/hammer.png", text: "MYTHIC: Deal 45 Damage.", effect: (g,u,t) => g.dealDmg(t, 45, u) }
    ],
    mage: [
        { name: "Fireball", rarity: "bronze", cost: 1, img: "assets/ice.png", text: "Deal 4 Dmg. 25% Ignite.", effect: (g,u,t) => { g.dealDmg(t, 4, u); if(Math.random()<0.25) g.addStatus(t,'ignite',1); } },
        { name: "Frostbolt", rarity: "bronze", cost: 1, img: "assets/ice.png", text: "Deal 2 Dmg. Freeze chance (25%).", effect: (g,u,t) => { g.dealDmg(t,2,u); if(Math.random()<0.25) t.status.frozen=1; } },
        { name: "Arcane Intellect", rarity: "silver", cost: 1, img: "assets/crystal.png", text: "Draw 2 Cards.", effect: (g,u,t) => { g.draw(u); g.draw(u); } },
        { name: "Mana Shield", rarity: "silver", cost: 1, img: "assets/shield.png", text: "Gain 5 Shield.", effect: (g,u,t) => { u.status.shield+=5; } },
        { name: "Wildfire", rarity: "gold", cost: 2, img: "assets/fire.png", text: "Apply 2 Ignite. Double existing Ignite.", effect: (g,u,t) => { g.addStatus(t, 'ignite', 2); t.status.ignite *= 2; } },
        { name: "Chain Lightning", rarity: "gold", cost: 3, img: "assets/strike.png", text: "Deal 7 Dmg (AoE).", aoe:true, effect: (g,u,t) => g.dealDmg(t,7,u,true) },
        { name: "Meteor", rarity: "purple", cost: 4, img: "assets/ice.png", text: "Deal 12 Dmg. Apply 1 Ignite.", effect: (g,u,t) => { g.dealDmg(t, 12, u); g.addStatus(t,'ignite',1); } },
        { name: "Blizzard", rarity: "purple", cost: 4, img: "assets/ice.png", text: "Deal 8 Dmg (AoE). 75% Freeze.", aoe:true, effect: (g,u,t) => { g.dealDmg(t,8,u,true); if(Math.random()<0.75) t.status.frozen=1; } },
        { name: "PYROBLAST", rarity: "red", cost: 6, img: "assets/explosion.png", text: "ULT: Deal 20 Damage (AoE).", aoe: true, effect: (g,u,t) => g.dealDmg(t, 20, u, true) },
        { name: "CATACLYSM", rarity: "green", cost: 9, img: "assets/explosion.png", text: "MYTHIC: 30 Dmg + 5 Ignite + Freeze.", effect: (g,u,t) => { g.dealDmg(t, 30, u, true); g.addStatus(t,'ignite',5); t.status.frozen=1; } }
    ],
    highroller: [
        { name: "Chip", rarity: "bronze", cost: 1, img: "assets/dice.png", text: "Deal 1-6 Dmg.", effect: (g,u,t) => g.dealDmg(t, Math.floor(Math.random()*6)+1, u) },
        { name: "Dice Throw", rarity: "bronze", cost: 1, img: "assets/dice.png", text: "Deal 3 or 6 Dmg.", effect: (g,u,t) => g.dealDmg(t, Math.random()>0.5 ? 6:3, u) },
        { name: "Coin Toss", rarity: "silver", cost: 0, img: "assets/coin.png", text: "Head: +3 Mana. Tail: 1 Dmg, 2 Mana, 3 Shield.", effect: (g,u,t) => { 
            if(Math.random()>0.5){ u.cp+=3; g.flash("HEADS (+3 Mana)", "gold"); }
            else{ g.dealDmg(u,1,u,true); u.cp+=2; u.status.shield+=3; g.flash("TAILS (Shield/Mana)", "silver"); } 
        }},
        { name: "Cheat", rarity: "silver", cost: 1, img: "assets/card.png", text: "Draw 2 Cards.", effect: (g,u,t) => { g.draw(u); g.draw(u); } },
        { name: "Double Down", rarity: "gold", cost: 1, img: "assets/coin.png", text: "Next Attack deals x2 Damage.", effect: (g,u,t) => { u.status.nextCrit = true; g.flash("DOUBLED!", "green"); } },
        { name: "High Stakes", rarity: "gold", cost: 2, img: "assets/slot.png", text: "Deal 20 Dmg (50% Chance) or 0.", effect: (g,u,t) => g.dealDmg(t, Math.random()>0.5?20:0, u) },
        { name: "Snake Eyes", rarity: "purple", cost: 2, img: "assets/dice.png", text: "Deal 2 OR 20 Dmg.", effect: (g,u,t) => g.dealDmg(t, Math.random()>0.5 ? 20 : 2, u) },
        { name: "Roulette", rarity: "purple", cost: 3, img: "assets/slot.png", text: "Heal 20 (50%) or Deal 20 (50%).", effect: (g,u,t) => { if(Math.random()>0.5) g.heal(u,20); else g.dealDmg(t,20,u); } },
        { name: "ALL IN", rarity: "red", cost: 0, img: "assets/skull.png", text: "ULT: 50% Deal 50 Dmg / 50% Die.", aoe: true, effect: (g,u,t) => { if(Math.random()>0.5) g.dealDmg(t, 50, u, true); else g.dealDmg(u, 999, u, true); }},
        { name: "HOUSE WINS", rarity: "green", cost: 7, img: "assets/slot.png", text: "MYTHIC: Deal 77 Damage.", effect: (g,u,t) => g.dealDmg(t, 77, u) }
    ],
    goblin: [
        { name: "Shiv", rarity: "bronze", cost: 1, img: "assets/dagger.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Rock Throw", rarity: "bronze", cost: 0, img: "assets/strike.png", text: "Deal 1 Dmg.", effect: (g,u,t) => g.dealDmg(t, 1, u) },
        { name: "Scavenge", rarity: "silver", cost: 1, img: "assets/bag.png", text: "Copy Opp. Last Card (Cost 0).", effect: (g,u,t) => { if(g.lastPlayedCard) { let c={...g.lastPlayedCard, cost:0}; u.hand.push(c); g.flash("STOLEN (0 Cost)!", "green"); } else g.flash("NOTHING!", "gray"); }},
        { name: "Trash Toss", rarity: "silver", cost: 1, img: "assets/bomb.png", text: "Deal 2 Dmg (AoE).", aoe:true, effect: (g,u,t) => g.dealDmg(t, 2, u, true) },
        { name: "Shin Kick", rarity: "gold", cost: 1, img: "assets/strike.png", text: "Deal 2 Dmg. Discard 1 Enemy Card.", effect: (g,u,t) => { g.dealDmg(t, 2, u); if(t.hand.length > 0) { t.hand.pop(); g.flash("DISCARDED!", "green"); } }},
        { name: "Pickpocket", rarity: "gold", cost: 2, img: "assets/coin.png", text: "Steal 2 Mana.", effect: (g,u,t) => { if(t.cp>=2){t.cp-=2; u.cp+=2;} else{u.cp+=t.cp; t.cp=0;} g.flash("YOINK!", "gold"); } },
        { name: "Bomb", rarity: "purple", cost: 3, img: "assets/bomb.png", text: "Deal 5-20 Random Dmg.", effect: (g,u,t) => g.dealDmg(t, Math.floor(Math.random()*16)+5, u) },
        { name: "Dirty Trick", rarity: "purple", cost: 1, img: "assets/potion.png", text: "75% Stun Opponent.", effect: (g,u,t) => { if(Math.random()<0.75) { t.status.frozen=1; g.flash("TRIPPED!", "green"); } else g.flash("FAILED", "gray"); } },
        { name: "DOOMSDAY", rarity: "red", cost: 8, img: "assets/explosion.png", text: "ULT: Set both HP to 10.", effect: (g,u,t) => { u.hp=10; t.hp=10; g.flash("CHAOS!", "red"); } },
        { name: "TOTAL THEFT", rarity: "green", cost: 7, img: "assets/bag.png", text: "MYTHIC: Steal ALL Mana & Shield. Deal 20 Dmg.", effect: (g,u,t) => { u.cp += t.cp; t.cp=0; u.status.shield += t.status.shield; t.status.shield=0; g.dealDmg(t, 20, u, true); }}
    ],
    minotaur: [
        { name: "Axe Cleave", rarity: "bronze", cost: 1, img: "assets/axe.png", text: "Deal 5 Dmg.", effect: (g,u,t) => g.dealDmg(t, 5, u) },
        { name: "Punch", rarity: "bronze", cost: 0, img: "assets/strike.png", text: "Deal 2 Dmg.", effect: (g,u,t) => g.dealDmg(t, 2, u) },
        { name: "Headbutt", rarity: "silver", cost: 0, img: "assets/strike.png", text: "Deal 3 Dmg. Take 1 Dmg.", effect: (g,u,t) => { g.dealDmg(t,3,u); g.dealDmg(u,1,u,true); } },
        { name: "Bellow", rarity: "silver", cost: 1, img: "assets/wind.png", text: "Gain 3 Mana. Take 2 Dmg.", effect: (g,u,t) => { u.cp+=3; g.dealDmg(u,2,u,true); } },
        { name: "Shield Breaker", rarity: "gold", cost: 2, img: "assets/axe.png", sb: true, text: "Break Shield. Deal 5 Dmg.", effect: (g,u,t) => g.dealDmg(t, 5, u, false, true) },
        { name: "Trample", rarity: "gold", cost: 2, img: "assets/strike.png", text: "Deal 8 Dmg.", effect: (g,u,t) => g.dealDmg(t, 8, u) },
        { name: "Rage", rarity: "purple", cost: 3, img: "assets/fire.png", text: "Deal 12 Dmg.", effect: (g,u,t) => g.dealDmg(t, 12, u) },
        { name: "Gore", rarity: "purple", cost: 4, img: "assets/axe.png", text: "Deal 15 Dmg. Take 3 Dmg.", effect: (g,u,t) => { g.dealDmg(t,15,u); g.dealDmg(u,3,u,true); } },
        { name: "ENCHIRIDION", rarity: "red", cost: 0, img: "assets/book.png", text: "ULT: Get 2 Adrenaline. +1 Dmg Perm. Take 2x Dmg (2 Turns).", effect: (g,u,t) => { 
            g.dealDmg(u, 5, u, true); // Take 5 dmg
            u.status.vulnerable = 2; // Double damage taken for 2 turns
            u.permanentDmgBuff += 1;
            u.hand.push({name:"Adrenaline", rarity:"silver", cost:0, img:"assets/potion.png", text:"Restore 15 Mana.", effect:(g2,u2,t2)=>{u2.cp+=15;}});
            u.hand.push({name:"Adrenaline", rarity:"silver", cost:0, img:"assets/potion.png", text:"Restore 15 Mana.", effect:(g2,u2,t2)=>{u2.cp+=15;}});
            g.flash("RAGE UNLEASHED", "red");
        }},
        { name: "SLAUGHTER", rarity: "green", cost: 5, img: "assets/axe.png", text: "MYTHIC: Deal 50 Dmg.", effect: (g,u,t) => g.dealDmg(t, 50, u) }
    ],
    paladin: [
        { name: "Smite", rarity: "bronze", cost: 1, img: "assets/hammer.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Bash", rarity: "bronze", cost: 2, img: "assets/shield.png", text: "Deal 2 Dmg. Gain 2 Shield.", effect: (g,u,t) => { g.dealDmg(t,2,u); u.status.shield+=2; } },
        { name: "Flash Heal", rarity: "silver", cost: 0, img: "assets/heal.png", text: "Heal 3 HP.", effect: (g,u,t) => g.heal(u, 3) },
        { name: "Blessing", rarity: "silver", cost: 1, img: "assets/sun.png", text: "Gain 1 Mana. Heal 2.", effect: (g,u,t) => { u.cp++; g.heal(u,2); } },
        { name: "Purify", rarity: "gold", cost: 1, img: "assets/potion.png", text: "Cleanse Debuffs. (-15 HP vs Haunt).", effect: (g,u,t) => { if(u.status.haunt>0){u.hp-=15;u.status.haunt=0;g.flash("PURIFIED","gold");}else{g.cleanse(u);g.heal(u,3);} } },
        { name: "Purge Strike", rarity: "gold", cost: 2, img: "assets/sun.png", text: "Deal 4 Dmg. Cleanse Self.", effect: (g,u,t) => { g.dealDmg(t, 4, u); g.cleanse(u); } },
        { name: "Holy Light", rarity: "purple", cost: 3, img: "assets/sun.png", text: "Deal 8 Dmg. Heal 8.", effect: (g,u,t) => { g.dealDmg(t, 8, u); g.heal(u, 8); } },
        { name: "Crusade", rarity: "purple", cost: 4, img: "assets/sword.png", text: "Deal 10 Dmg. Gain 5 Shield.", effect: (g,u,t) => { g.dealDmg(t, 10, u); u.status.shield+=5; } },
        { name: "JUDGEMENT", rarity: "red", cost: 5, img: "assets/explosion.png", text: "ULT: Deal 25% HP Dmg.", aoe: true, effect: (g,u,t) => g.dealDmg(t, Math.floor(u.hp * 0.25), u, true) },
        { name: "EXORCISM", rarity: "green", cost: 7, img: "assets/sun.png", text: "MYTHIC: 30 Dmg + Remove enemy mana.", effect: (g,u,t) => { g.dealDmg(t, 30, u, true); t.cp = 0; } }
    ],
    assassin: [
        { name: "Stab", rarity: "bronze", cost: 1, img: "assets/dagger.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Throat Slit", rarity: "bronze", cost: 1, img: "assets/dagger.png", text: "Deal 2 Dmg. Bleed (1 Dmg to self).", effect: (g,u,t) => { g.dealDmg(t,5,u); g.dealDmg(u,1,u,true); } }, 
        { name: "Smoke Bomb", rarity: "silver", cost: 1, img: "assets/smoke.png", text: "50% Dodge.", effect: (g,u,t) => { u.status.evasion = true; g.flash("EVASIVE", "gray"); } },
        { name: "Preparation", rarity: "silver", cost: 0, img: "assets/potion.png", text: "Gain 2 Mana.", effect: (g,u,t) => { u.cp+=2; } }, 
        { name: "Venom Strike", rarity: "gold", cost: 2, img: "assets/dagger.png", text: "Deal 2 Dmg per Poison.", effect: (g,u,t) => g.dealDmg(t, t.status.poison * 2, u) },
        { name: "Toxic Cloud", rarity: "gold", cost: 2, img: "assets/poison.png", text: "Apply 3 Poison.", effect: (g,u,t) => g.addStatus(t, 'poison', 3) }, 
        { name: "Backstab", rarity: "purple", cost: 3, img: "assets/dagger.png", text: "Deal 10 Dmg. Apply Exhaust (2 Turns).", effect: (g,u,t) => { g.dealDmg(t, 10, u); t.status.exhaust = 3; g.flash("EXHAUSTED", "gray"); } },
        { name: "Shadow Kill", rarity: "purple", cost: 3, img: "assets/smoke.png", text: "Deal 8 Dmg. Enter Stealth.", effect: (g,u,t) => { g.dealDmg(t,8,u); u.status.stealth=1; } }, 
        { name: "ASSASSINATE", rarity: "red", cost: 4, img: "assets/skull.png", text: "ULT: Deal 25 Dmg.", aoe: true, effect: (g,u,t) => g.dealDmg(t, 25, u, true) },
        { name: "PHANTOM", rarity: "green", cost: 6, img: "assets/smoke.png", text: "MYTHIC: Deal 50 Damage.", effect: (g,u,t) => g.dealDmg(t, 50, u, true) }
    ],
    prince: [
        { name: "Thrust", rarity: "bronze", cost: 1, img: "assets/sword.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Slash", rarity: "bronze", cost: 2, img: "assets/sword.png", text: "Deal 6 Dmg.", effect: (g,u,t) => g.dealDmg(t, 6, u) }, 
        { name: "Bounty", rarity: "silver", cost: 1, img: "assets/coin.png", text: "Gain 3 Mana.", effect: (g,u,t) => { u.cp+=3; } },
        { name: "Command", rarity: "silver", cost: 1, img: "assets/shield.png", text: "Gain 5 Shield. Draw 1.", effect: (g,u,t) => { u.status.shield+=5; g.draw(u); } }, 
        { name: "Pay Off", rarity: "gold", cost: 2, img: "assets/coin.png", text: "Freeze Opponent (1 Turn).", effect: (g,u,t) => { t.status.frozen = 1; g.flash("BRIBED!", "gold"); } },
        { name: "Duel", rarity: "gold", cost: 2, img: "assets/sword.png", text: "Deal 3 Dmg. Parry Next.", effect: (g,u,t) => { g.dealDmg(t,3,u); u.status.parry=true; } }, 
        { name: "Lunge", rarity: "purple", cost: 2, img: "assets/sword.png", text: "Deal 10 Dmg.", effect: (g,u,t) => g.dealDmg(t, 10, u) },
        { name: "Royal Strike", rarity: "purple", cost: 4, img: "assets/sword.png", text: "Deal 12 Dmg. Apply Exhaust (2 Turns).", effect: (g,u,t) => { g.dealDmg(t, 12, u); t.status.exhaust = 3; g.flash("EXHAUSTED", "gray"); } }, 
        { name: "EXECUTION", rarity: "red", cost: 5, img: "assets/sword.png", text: "ULT: Deal 35 Damage. (AoE)", aoe: true, effect: (g,u,t) => g.dealDmg(t, 35, u, true) },
        { name: "DECREE", rarity: "green", cost: 10, img: "assets/sword.png", text: "MYTHIC: Set Opponent HP to 1.", effect: (g,u,t) => { t.hp = 1; g.flash("KNEEL!", "gold"); } }
    ],
    zombieking: [
        { name: "Scratch", rarity: "bronze", cost: 1, img: "assets/claw.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Bite", rarity: "bronze", cost: 1, img: "assets/fang.png", text: "Deal 2 Dmg. Heal 1.", effect: (g,u,t) => { g.dealDmg(t,2,u); g.heal(u,1); } }, 
        { name: "Infect", rarity: "silver", cost: 1, img: "assets/poison.png", text: "Apply 2 Poison.", effect: (g,u,t) => g.addStatus(t, 'poison', 2) },
        { name: "Rot", rarity: "silver", cost: 1, img: "assets/smoke.png", text: "Deal 2 Dmg (AoE).", aoe:true, effect: (g,u,t) => g.dealDmg(t,2,u,true) }, 
        { name: "Spawn Zombie", rarity: "gold", cost: 2, img: "assets/skull.png", text: "Spawn Zombie (10 HP). Max 4.", effect: (g,u,t) => g.spawnMinion(u, "Zombie", 10, 2, "poison", 4) },
        { name: "Infectious Bile", rarity: "gold", cost: 2, img: "assets/poison.png", text: "Apply 5 Poison.", effect: (g,u,t) => g.addStatus(t,'poison',5) }, 
        { name: "Horde Strike", rarity: "purple", cost: 2, img: "assets/strike.png", text: "Deal 3 Dmg per Zombie. Apply Exhaust (2 Turns).", effect: (g,u,t) => { g.dealDmg(t, 3 * u.minions.length, u); t.status.exhaust=3; g.flash("EXHAUSTED", "gray"); } },
        { name: "Swarm Call", rarity: "purple", cost: 3, img: "assets/skull.png", text: "Spawn 2 Zombies.", effect: (g,u,t) => { g.spawnMinion(u,"Zombie",10,2,"poison",4); g.spawnMinion(u,"Zombie",10,2,"poison",4); } }, 
        { name: "OUTBREAK", rarity: "red", cost: 5, img: "assets/poison.png", text: "ULT: Fill board with Zombies.", effect: (g,u,t) => { while(u.minions.length<4) g.spawnMinion(u, "Zombie", 10, 2, "poison", 4); } },
        { name: "APOCALYPSE", rarity: "green", cost: 8, img: "assets/skull.png", text: "MYTHIC: Zombies attack 3 times immediately.", effect: (g,u,t) => { g.triggerMinions(u); g.triggerMinions(u); g.triggerMinions(u); } }
    ],
    ghost: [
        { name: "Touch", rarity: "bronze", cost: 1, img: "assets/hand.png", text: "Deal 2 Dmg. Apply 1 Haunt.", effect: (g,u,t) => { g.dealDmg(t,2,u); g.addStatus(t, 'haunt', 1); } },
        { name: "Spook", rarity: "bronze", cost: 1, img: "assets/ghost.png", text: "Apply 1 Haunt.", effect: (g,u,t) => g.addStatus(t, 'haunt', 1) }, 
        { name: "Boo", rarity: "silver", cost: 1, img: "assets/ghost.png", text: "Apply 2 Haunts.", effect: (g,u,t) => g.addStatus(t, 'haunt', 2) },
        { name: "Phase", rarity: "silver", cost: 1, img: "assets/smoke.png", text: "Gain 50% Dodge.", effect: (g,u,t) => { u.status.evasion=true; g.flash("PHASED","cyan"); } }, 
        { name: "Poltergeist", rarity: "gold", cost: 2, img: "assets/wind.png", text: "Deal 5 Dmg. 25% Freeze.", effect: (g,u,t) => { g.dealDmg(t, 5, u); if(Math.random() < 0.25) { t.status.frozen = 1; g.flash("FROZEN!", "cyan"); }}},
        { name: "Terror", rarity: "gold", cost: 2, img: "assets/ghost.png", text: "Apply 3 Haunts.", effect: (g,u,t) => g.addStatus(t, 'haunt', 3) }, 
        { name: "Chill", rarity: "purple", cost: 2, img: "assets/ice.png", text: "50% Freeze. Apply 1 Haunt.", effect: (g,u,t) => { if(Math.random() < 0.50) { t.status.frozen = 1; g.flash("FROZEN!", "cyan"); } g.addStatus(t, 'haunt', 1); }},
        { name: "Poltergeist Strike", rarity: "purple", cost: 3, img: "assets/strike.png", text: "Deal 10 Dmg. Apply 2 Haunts.", effect: (g,u,t) => { g.dealDmg(t,10,u); g.addStatus(t,'haunt',2); } }, 
        { name: "POSSESSION", rarity: "red", cost: 5, img: "assets/eye.png", text: "ULT: Steal 2 Cards from enemy hand.", effect: (g,u,t) => { if(t.hand.length>0) u.hand.push(t.hand.pop()); if(t.hand.length>0) u.hand.push(t.hand.pop()); g.flash("POSSESSED!", "cyan"); } },
        { name: "NIGHTMARE", rarity: "green", cost: 0, img: "assets/skull.png", text: "MYTHIC: Apply 5 Haunts.", effect: (g,u,t) => g.addStatus(t, 'haunt', 5) }
    ],
    speedster: [
        { name: "Jab", rarity: "bronze", cost: 1, img: "assets/strike.png", text: "Deal 2 Dmg. Draw 1.", effect: (g,u,t) => { g.dealDmg(t, 2, u); g.draw(u); } },
        { name: "Kick", rarity: "bronze", cost: 1, img: "assets/strike.png", text: "Deal 3 Dmg. 50% Dodge.", effect: (g,u,t) => { g.dealDmg(t,3,u); if(Math.random()>0.5) u.status.evasion=true; } },
        { name: "Blur", rarity: "silver", cost: 0, img: "assets/wind.png", text: "Gain 1 Mana. Draw 1.", effect: (g,u,t) => { u.cp+=1; g.draw(u); } },
        { name: "Stretch", rarity: "silver", cost: 0, img: "assets/heal.png", text: "Heal 3.", effect: (g,u,t) => g.heal(u,3) },
        { name: "Momentum", rarity: "gold", cost: 1, img: "assets/wind.png", text: "Deal 2 Dmg. Draw 1. If 0 Mana, Draw 2.", effect: (g,u,t) => { g.dealDmg(t, 2, u); g.draw(u); if(u.cp===0) g.draw(u); } },
        { name: "Sprint", rarity: "gold", cost: 2, img: "assets/wind.png", text: "Gain 4 Mana.", effect: (g,u,t) => u.cp+=4 },
        { name: "Rush", rarity: "purple", cost: 2, img: "assets/strike.png", text: "Deal 4 Dmg x Combo Count.", effect: (g,u,t) => g.dealDmg(t, 4 * Math.max(1, g.combo), u) },
        { name: "Mach Punch", rarity: "purple", cost: 3, img: "assets/strike.png", text: "Deal 10 Dmg. Draw 2.", effect: (g,u,t) => { g.dealDmg(t,10,u); g.draw(u); g.draw(u); } },
        { name: "OMNISLASH", rarity: "red", cost: 4, img: "assets/explosion.png", text: "ULT: Deal 5 Dmg (AoE) x Combo.", aoe: true, effect: (g,u,t) => g.dealDmg(t, 5 * Math.max(1, g.combo), u, true) },
        { name: "INF. MASS", rarity: "green", cost: 5, img: "assets/strike.png", text: "MYTHIC: Deal 45 Damage.", effect: (g,u,t) => g.dealDmg(t, 45, u) }
    ],
    engineer: [
        { name: "Wrench", rarity: "bronze", cost: 1, img: "assets/hammer.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Wrench Hit", rarity: "bronze", cost: 1, img: "assets/strike.png", text: "Deal 2 Dmg. Heal Turret 2.", effect: (g,u,t) => { g.dealDmg(t,2,u); if(u.minions.length>0) u.minions[0].hp+=2; } },
        { name: "Flame Turret", rarity: "silver", cost: 2, img: "assets/fire.png", text: "Spawn Flame Turret (Blue/Silver).", effect: (g,u,t) => g.spawnMinion(u, "Flame Turret", 8, 2, "fire") },
        // CHANGED: Oil Slick -> Wrench Throw (Basic Attack)
        { name: "Wrench Throw", rarity: "silver", cost: 1, img: "assets/hammer.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t,4,u) },
        { name: "Poison Turret", rarity: "purple", cost: 3, img: "assets/poison.png", text: "Spawn Poison Gun (Purple).", effect: (g,u,t) => g.spawnMinion(u, "Psn Gun", 10, 2, "poison") },
        { name: "Rocket", rarity: "purple", cost: 3, img: "assets/bomb.png", text: "Deal 10 Dmg (AoE).", aoe:true, effect: (g,u,t) => g.dealDmg(t,10,u,true) },
        { name: "Repair", rarity: "gold", cost: 1, img: "assets/heal.png", text: "Heal self or turret 5 HP.", effect: (g,u,t) => { if(u.minions.length>0) u.minions[0].hp+=5; else g.heal(u,5); } },
        { name: "Overclock", rarity: "gold", cost: 2, img: "assets/wind.png", text: "Turrets attack immediately.", effect: (g,u,t) => g.triggerMinions(u) },
        { name: "BEAR TRAP", rarity: "red", cost: 4, img: "assets/trap.png", text: "ULT: Freeze enemy 2 turns. +10 Shield.", effect: (g,u,t) => { t.status.frozen = 2; u.status.shield+=10; g.flash("TRAPPED!", "orange"); } },
        { name: "OMEGA TURRET", rarity: "green", cost: 8, img: "assets/bomb.png", text: "MYTHIC: Spawn Omega (20 HP, 10 Dmg).", effect: (g,u,t) => g.spawnMinion(u, "OMEGA", 20, 10, "normal") }
    ],
    pirate: [
        { name: "Cutlass", rarity: "bronze", cost: 1, img: "assets/sword.png", text: "Deal 3 Dmg.", effect: (g,u,t) => g.dealDmg(t, 3, u) },
        { name: "Pistol", rarity: "bronze", cost: 1, img: "assets/bomb.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Parley", rarity: "silver", cost: 0, img: "assets/bag.png", text: "Heal 2. Draw 1.", effect: (g,u,t) => { g.heal(u, 2); g.draw(u); } },
        { name: "Barrel", rarity: "silver", cost: 2, img: "assets/barrel.png", text: "Deal 3 Dmg. Place 1 Keg.", effect: (g,u,t) => { g.dealDmg(t,3,u); g.addStatus(t, 'keg', 1); } }, 
        { name: "Drink Grog", rarity: "silver", cost: 1, img: "assets/potion.png", text: "Heal 5. Draw 1.", effect: (g,u,t) => { g.heal(u,5); g.draw(u); } },
        { name: "Plunder", rarity: "gold", cost: 2, img: "assets/coin.png", text: "Deal 4 Dmg. Steal 1 Mana if unblocked.", effect: (g,u,t) => { let oldHp = t.hp; g.dealDmg(t, 4, u); if(t.hp < oldHp && t.cp > 0) { t.cp--; u.cp++; g.flash("STOLEN MANA", "gold"); } }},
        { name: "Broadside", rarity: "gold", cost: 3, img: "assets/bomb.png", text: "Deal 3 Dmg x3.", effect: (g,u,t) => { g.dealDmg(t,3,u); g.dealDmg(t,3,u); g.dealDmg(t,3,u); } },
        // CHANGED: CANNON NOW DEALS +2 DMG PER KEG
        { name: "Cannon", rarity: "purple", cost: 3, img: "assets/bomb.png", text: "Deal 8 Dmg + 2 per Keg.", effect: (g,u,t) => g.dealDmg(t, 8 + (t.status.keg * 2), u) },
        { name: "Boarding Party", rarity: "purple", cost: 3, img: "assets/sword.png", text: "Deal 5 Dmg. Place 2 Kegs.", effect: (g,u,t) => { g.dealDmg(t,5,u); g.addStatus(t,'keg',2); } },
        { name: "KRAKEN", rarity: "red", cost: 5, img: "assets/skull.png", text: "ULT: Detonate Kegs x10 Dmg.", effect: (g,u,t) => { let dmg = t.status.keg * 10; if(dmg===0) g.flash("NO KEGS!", "gray"); else { g.dealDmg(t, dmg, u, true); t.status.keg=0; } }},
        { name: "DAVY JONES", rarity: "green", cost: 6, img: "assets/skull.png", text: "MYTHIC: 5 Kegs + Loot 3 Mana.", effect: (g,u,t) => { g.addStatus(t, 'keg', 5); u.cp = Math.min(u.maxCp, u.cp + 3); g.flash("LOOTED!", "#00ff00"); } }
    ],
    vampire: [
        { name: "Claw", rarity: "bronze", cost: 1, img: "assets/claw.png", text: "Deal 3 Dmg. Heal 1.", effect: (g,u,t) => { g.dealDmg(t, 3, u); g.heal(u, 1); } },
        { name: "Scratch", rarity: "bronze", cost: 1, img: "assets/claw.png", text: "Deal 4 Dmg.", effect: (g,u,t) => g.dealDmg(t, 4, u) },
        { name: "Transfusion", rarity: "silver", cost: 2, img: "assets/potion.png", text: "Steal 1 MAX MANA from Opp.", effect: (g,u,t) => { if(t.maxCp > 1) { t.maxCp--; u.maxCp++; t.cp--; u.cp++; g.flash("MANA STOLEN", "purple"); } } },
        { name: "Bat Form", rarity: "silver", cost: 1, img: "assets/smoke.png", text: "Heal 3. Dodge Next.", effect: (g,u,t) => { g.heal(u,3); u.status.evasion=true; } },
        { name: "Sacrifice", rarity: "gold", cost: 0, img: "assets/blood.png", text: "Take 5 Dmg. Draw 3 Cards.", effect: (g,u,t) => { g.dealDmg(u, 5, u, true); g.draw(u); g.draw(u); g.draw(u); } },
        { name: "Blood Let", rarity: "gold", cost: 2, img: "assets/blood.png", text: "Deal 5 Dmg. If blocked, Heal 5.", effect: (g,u,t) => { let oldHp=t.hp; g.dealDmg(t,5,u); if(t.hp===oldHp) g.heal(u,5); } },
        { name: "Drain", rarity: "purple", cost: 3, img: "assets/blood.png", text: "Deal 8 Dmg. Heal 4.", effect: (g,u,t) => { g.dealDmg(t, 8, u); g.heal(u, 4); } },
        { name: "Nightmare", rarity: "purple", cost: 4, img: "assets/skull.png", text: "Deal 12 Dmg. Heal 6.", effect: (g,u,t) => { g.dealDmg(t,12,u); g.heal(u,6); } },
        { name: "ARMAGEDDON", rarity: "red", cost: 6, img: "assets/skull.png", text: "ULT: Deal 10 Dmg. Heal 10 HP. (AoE)", aoe: true, effect: (g,u,t) => { g.dealDmg(t, 10, u, true); g.heal(u, 10); } },
        { name: "THE THIRST", rarity: "green", cost: 8, img: "assets/blood.png", text: "MYTHIC: Deal 25 Dmg. Heal 25.", effect: (g,u,t) => { g.dealDmg(t, 25, u, true); g.heal(u, 25); } }
    ]
};

class GameEngine {
    constructor() {
        this.p1 = null; this.p2 = null; this.turn = 1; this.state = 'select'; this.combo = 0;
        this.round = 1; 
        this.consecutiveSkips = 0; 
    }

    showInfo(heroKey) {
        document.getElementById('info-name').innerText = heroKey.toUpperCase();
        document.getElementById('info-desc').innerText = BASE_STATS[heroKey].desc;
        document.getElementById('info-strong').innerText = "Strong Vs: " + BASE_STATS[heroKey].strongVs;
        document.getElementById('info-weak').innerText = "Weak Vs: " + BASE_STATS[heroKey].weakVs;
    }

    showRandomInfo() {
        document.getElementById('info-name').innerText = "RANDOM";
        document.getElementById('info-desc').innerText = "Picks a random hero.";
        document.getElementById('info-strong').innerText = "Strong Vs: Destiny";
        document.getElementById('info-weak').innerText = "Weak Vs: Bad Luck";
    }

    selectHero(heroClass) {
        if(heroClass === 'random') {
            const keys = Object.keys(BASE_STATS);
            const randomKey = keys[Math.floor(Math.random() * keys.length)];
            this.selectHero(randomKey);
            return;
        }

        const stats = BASE_STATS[heroClass];
        const randUlt = 6 + Math.floor(Math.random() * 5);
        const randMythic = 12 + Math.floor(Math.random() * 5);
        
        const p = {
            id: !this.p1 ? 1 : 2,
            name: !this.p1 ? "Player 1" : "Player 2",
            hero: heroClass,
            hp: stats.hp, maxHp: stats.hp,
            maxHand: stats.maxHand, burnReward: stats.burn, 
            ultRound: randUlt, mythicRound: randMythic,      
            cp: 1, maxCp: 10, hand: [], deck: [], discard: [], minions: [],
            status: { shield: 0, poison: 0, chill: 0, keg: 0, frozen: 0, evasion: false, stealth: 0, ignite: 0, bloodDebt: 0, parry: false, dodgeBonus: 0, nextCrit: false, haunt: 0, exhaust: 0, vulnerable: 0, jesterBomb: 0 },
            turnsWithoutDamage: 0, receivedUlt: false, receivedMythic: false,
            nextTurnMana: 0, nextTurnDmg: 0, permanentDmgBuff: 0,
            poisonTurns: 0, igniteTurns: 0
        };
        this.buildDeck(p);

        if(!this.p1) {
            this.p1 = p;
            document.querySelector('.title').innerText = "PLAYER 2 SELECT";
        } else {
            this.p2 = p;
            this.initGame();
        }
    }

    buildDeck(p) {
        let src = DECKS[p.hero];
        if(!src) src = DECKS['paladin']; 
        
        const pushCard = (rarity, count) => {
            const cards = src.filter(c => c.rarity === rarity);
            if(cards.length === 0) return;
            for(let i=0; i<count; i++) p.deck.push({...cards[i % cards.length]}); 
        };
        pushCard("bronze", 8); pushCard("silver", 6); pushCard("gold", 4); pushCard("purple", 3);
        p.deck.sort(() => Math.random() - 0.5);
    }

    initGame() {
        if(this.p1.hero === 'pirate') this.p2.status.keg = 1;
        if(this.p2.hero === 'pirate') this.p1.status.keg = 1;
        for(let i=0; i<5; i++) { this.draw(this.p1); this.draw(this.p2); }
        document.getElementById('screen-select').classList.remove('active');
        this.startTurn(); 
    }

    startTurn() {
        document.getElementById('screen-intermission').classList.remove('active');
        document.getElementById('screen-arena').classList.add('active');
        const u = this.getActive();
        const t = this.getTarget();
        
        this.combo = 0;
        u.status.evasion = false; u.status.dodgeBonus = 0; u.status.parry = false; u.status.nextCrit = false;

        // JESTER BOMB
        if(u.status.jesterBomb > 0) {
            u.status.jesterBomb--;
            if(u.status.jesterBomb === 0) {
                this.dealDmg(t, 100, u, true);
                this.flash("JACK IN THE BOX!!!", "red");
            } else {
                this.flash(`BOMB: ${u.status.jesterBomb}`, "pink");
            }
        }

        // APPLY RAGE BUFFS
        if (u.nextTurnMana > 0) { u.cp += u.nextTurnMana; u.nextTurnMana = 0; }

        this.triggerMinions(u);

        if(t.status.haunt >= 15) { this.gameOver(u.name + " (GHOST VICTORY)"); return; }
        if(u.status.haunt >= 3 && u.status.haunt < 15) { 
            u.status.frozen = 1; 
            this.flash("HAUNTED FREEZE!", "cyan"); 
        }

        if (this.round >= u.ultRound && !u.receivedUlt) {
            u.receivedUlt = true;
            let c = DECKS[u.hero] ? DECKS[u.hero].find(x => x.rarity === 'red') : null;
            if (c) { u.hand.push({...c}); this.flash("ULTIMATE!", "red"); }
        }
        if (this.round >= u.mythicRound && !u.receivedMythic) {
            u.receivedMythic = true;
            let c = DECKS[u.hero] ? DECKS[u.hero].find(x => x.rarity === 'green') : null;
            if (c) { u.hand.push({...c}); this.flash("MYTHIC!", "green"); }
        }

        if(u.hero === 'necromancer') {
            if(t.status.poison > 0) { u.hp += t.status.poison; this.flash(`NECRO HEAL +${t.status.poison}`, "green"); }
            if(t.status.ignite > 0) { g.cleanse(u); this.flash("FIRE CLEANSE", "white"); }
        }
        if(u.status.bloodDebt > 0) {
            let pay = Math.ceil(u.status.bloodDebt / 2);
            u.status.bloodDebt -= pay;
            this.dealDmg(u, pay, u, true); 
        }
        if(u.status.poison > 0) {
            if(u.hero !== 'ghost') {
                this.dealDmg(u, u.status.poison, u, true);
                this.flash(`POISON -${u.status.poison}`, "#27ae60");
                if (u.poisonTurns > 0) u.poisonTurns--;
                if (u.poisonTurns <= 0) { u.status.poison = 0; this.flash("POISON FADED", "#ccc"); }
            }
        }
        if(u.status.ignite > 0) {
            this.dealDmg(u, u.status.ignite, t, true); 
            this.flash(`IGNITE -${u.status.ignite}`, "orange");
            if(u.igniteTurns > 0) u.igniteTurns--;
            if(u.igniteTurns <= 0) { u.status.ignite = 0; this.flash("IGNITE FADED", "#ccc"); }
        }

        if(u.status.frozen > 0) {
            u.status.frozen = 0; // RESET AFTER 1 TURN
            this.flash("FROZEN!", "#3498db");
            setTimeout(() => this.endTurn(), 1500);
            this.render();
            return; 
        }

        if(u.status.exhaust > 0) {
            u.status.exhaust--; 
            if(u.status.exhaust > 0) this.flash("STILL EXHAUSTED", "gray");
        }

        if(u.status.vulnerable > 0) {
            u.status.vulnerable--;
            this.flash("VULNERABLE!", "red");
        }

        u.cp = Math.min(u.cp + 3, u.maxCp); 
        this.draw(u); 
        this.render();
    }

    triggerMinions(player) {
        if(player.minions.length === 0) return;
        const target = player.id === 1 ? this.p2 : this.p1;
        player.minions.forEach(m => {
            let dmg = m.dmg || 1;
            if(m.type === "fire") { this.dealDmg(target, dmg, player, false); this.addStatus(target, 'ignite', 1); }
            else if(m.type === "poison") { this.dealDmg(target, dmg, player, false); this.addStatus(target, 'poison', 1); }
            else { this.dealDmg(target, dmg, player, false); }
        });
    }

    spawnMinion(player, name, hp, dmg, type, max=3) {
        if(player.minions.length >= max) { this.flash("MAX MINIONS", "gray"); return; }
        player.minions.push({name: name, hp: hp, maxHp: hp, dmg: dmg, type: type});
        this.render();
    }

    buyCard() {
        const u = this.getActive();
        if (u.cp < 10) { this.flash("NEED 10 MANA", "gray"); return; }
        u.cp -= 3; this.draw(u); this.flash("BOUGHT CARD", "#2ecc71"); this.render();
    }

    playCard(index) {
        const u = this.getActive();
        const t = this.getTarget();
        const card = u.hand[index];
        if(u.cp < card.cost) { this.flash("NEED MANA", "gray"); return; }

        if(u.status.exhaust > 0 && this.combo >= 1) { this.flash("EXHAUSTED! (MAX 1)", "gray"); return; }

        this.consecutiveSkips = 0;

        // Apply Ignite Damage on card play (Mage Passive)
        if(u.status.ignite > 0) { this.dealDmg(u, u.status.ignite, t, true); }
        
        if (card.text.includes("Deal")) u.status.stealth = 0;

        u.cp -= card.cost;
        if(u.hero === 'highroller' && Math.random() < 0.2) { u.cp += card.cost; this.flash("REFUND!", "#2ecc71"); }

        u.hand.splice(index, 1);
        u.discard.push(card); 
        
        this.combo++; 
        this.lastPlayedCard = card;
        card.effect(this, u, t);
        this.checkWin();
        this.render();
    }

    dealDmg(target, amount, source, isAoE = false, isShieldBreaker = false) {
        // GLOBAL BUFFS
        if (source && (source.nextTurnDmg > 0 || source.permanentDmgBuff > 0)) {
            amount += (source.nextTurnDmg + source.permanentDmgBuff);
        }

        // VULNERABILITY
        if (target.status.vulnerable > 0) amount *= 2;

        if(target.hero === 'ghost' && (source === target || !source)) return; 
        if(target.hero === 'zombieking' && isShieldBreaker) { amount *= 2; this.flash("WEAKNESS!", "red"); }

        if(target.minions.length > 0 && !isAoE && source !== target) {
            let m = target.minions[0];
            m.hp -= amount;
            this.flash(`MINION HIT -${amount}`, "#ccc");
            if(m.hp <= 0) { target.minions.shift(); this.flash(`${m.name} DIED`, "red"); }
            this.render();
            return;
        }

        if(isAoE && target.minions.length > 0) {
            target.minions.forEach(m => m.hp -= Math.floor(amount * 1.5)); 
            target.minions = target.minions.filter(m => m.hp > 0);
        }

        if(target.status.parry && source !== target) {
            target.status.parry = false; this.flash("PARRIED!", "gold");
            if(source) this.dealDmg(source, amount, target, true); 
            return;
        }

        if (isShieldBreaker && target.status.shield > 0) { target.status.shield = 0; this.flash("SHIELD SHATTERED!", "orange"); }

        if (!isAoE && source !== target) {
            if (target.status.stealth > 0) { this.flash("MISSED (STEALTH)", "gray"); return; }
            let dodgeChance = target.status.evasion ? 0.5 : 0;
            dodgeChance += target.status.dodgeBonus || 0;
            if(Math.random() < dodgeChance) { this.flash("DODGED!", "#aaa"); return; }
        }

        let isCrit = false;
        if(source && source.status.nextCrit) { amount *= 2; isCrit = true; source.status.nextCrit = false; }
        
        if (isAoE) target.hp -= amount;
        else {
            if (target.status.shield > 0) {
                if (amount >= target.status.shield) {
                    let rem = amount - target.status.shield;
                    target.status.shield = 0; target.hp -= rem;
                    this.flash("SHIELD BROKEN!", "#ccc");
                } else {
                    target.status.shield -= amount; this.flash("BLOCKED", "#3498db"); return; 
                }
            } else target.hp -= amount;
        }

        if(target.hero === 'ghost' && amount >= 10 && source !== target) {
            target.cp = Math.max(0, target.cp - 1);
            this.flash("MANA KNOCKED OUT!", "cyan");
        }

        if(isCrit) this.flash(`CRITICAL! -${amount}`, "red");
        else this.flash(`-${amount}`, "#e74c3c");
        
        this.triggerShake(target.id);
    }

    heal(target, amount) {
        if (target.hero === 'paladin' && target.hp + amount > target.maxHp) {
            let overflow = (target.hp + amount) - target.maxHp;
            target.hp = target.maxHp; 
            target.status.shield += Math.floor(overflow / 2);
            this.flash(`SHIELD +${Math.floor(overflow/2)}`, "gold");
        } else {
            target.hp += amount;
            if (target.hp > target.maxHp) target.hp = target.maxHp;
            this.flash(`+${amount}`, "#2ecc71");
        }
    }

    addStatus(target, type, amount) {
        if(target.hero === 'ghost' && (type === 'poison' || type === 'ignite')) { this.flash("IMMUNE", "cyan"); return; }
        
        if(target.hero === 'lumberjack' && type === 'frozen') { this.flash("IMMUNE TO COLD", "brown"); return; }

        target.status[type] += amount;
        
        if(type === 'poison') target.poisonTurns = 5;
        if(type === 'ignite') target.igniteTurns = 2;

        this.flash(`${type.toUpperCase()} +${amount}`, "white");
    }

    draw(player) {
        if (player.hand.length >= player.maxHand) { 
            if(player.burnReward === 'hp') { this.heal(player, 1); this.flash("BURN: +1 HP", "#e74c3c"); } 
            else { player.cp = Math.min(player.cp + 1, player.maxCp); this.flash("BURN: +1 MANA", "#3498db"); }
            return; 
        }
        
        if (player.deck.length === 0) { 
            if (player.discard.length > 0) {
                player.deck = [...player.discard];
                player.discard = [];
                player.deck.sort(() => Math.random() - 0.5);
                this.flash("DECK RESHUFFLED", "white");
            } else {
                this.flash("FATIGUE! -5 HP", "red"); this.dealDmg(player, 5, player, true); return; 
            }
        }
        
        player.hand.push(player.deck.pop());
    }

    swapHand() {
        const u = this.getActive();
        if (u.cp < 2) { this.flash("NEED 2 MANA", "gray"); return; }
        if (u.hand.length < 5) { this.flash("NEED 5 CARDS MIN", "gray"); return; }
        u.cp -= 2;
        u.hand.forEach(c => u.deck.push(c));
        u.hand = []; u.deck.sort(() => Math.random() - 0.5);
        for(let i=0; i<5; i++) this.draw(u);
        this.flash("SWAPPED", "white");
        this.render();
    }

    endTurn() {
        this.consecutiveSkips++; 
        const u = this.getActive();
        
        // Reset Temporary Buffs
        u.nextTurnDmg = 0; 

        // SPEEDSTER ONLY CHECK: Combo > 5 = Exhausted for 2 turns
        if (u.hero === 'speedster' && this.combo > 5) {
            u.status.exhaust = 3; 
            this.flash("SPEEDSTER EXHAUSTED", "gray");
        }

        if (this.consecutiveSkips >= 4) {
            this.draw(this.p1); this.draw(this.p1);
            this.draw(this.p2); this.draw(this.p2);
            this.flash("STALEMATE! DRAW 2", "white");
            this.consecutiveSkips = 0;
        }

        if (this.turn === 2) this.round++;
        this.turn = this.turn === 1 ? 2 : 1;
        this.showIntermission();
    }

    showIntermission() {
        document.getElementById('screen-arena').classList.remove('active');
        document.getElementById('screen-intermission').classList.add('active');
        document.getElementById('next-player-name').innerText = `PLAYER ${this.turn}`;
    }

    getActive() { return this.turn === 1 ? this.p1 : this.p2; }
    getTarget() { return this.turn === 1 ? this.p2 : this.p1; }
    
    cleanse(player) {
        player.status.poison = 0; player.status.ignite = 0;
        player.status.keg = 0; player.status.frozen = 0;
        player.status.exhaust = 0; 
        this.flash("CLEANSED!", "white");
    }

    triggerShake(targetId) {
        const zone = this.turn === targetId ? '.player-zone' : '.opponent-zone';
        document.querySelector(zone).classList.add('shake');
        setTimeout(()=>document.querySelector(zone).classList.remove('shake'), 400);
    }

    flash(text, color) {
        const el = document.getElementById('action-text');
        el.innerText = text; el.style.color = color;
        el.classList.remove('pop-anim'); void el.offsetWidth; el.classList.add('pop-anim');
    }

    gameOver(msg) {
        document.getElementById('victory-text').innerText = msg;
        document.getElementById('screen-victory').classList.add('active');
    }

    checkWin() {
        if(this.p1.hp <= 0 || this.p2.hp <= 0) {
            const winner = this.p1.hp > 0 ? "PLAYER 1 WINS!" : "PLAYER 2 WINS!";
            this.gameOver(winner);
        }
    }

    render() {
        const u = this.getActive();
        const t = this.getTarget();
        
        document.getElementById('my-name').innerText = `${u.name} (${u.hero.toUpperCase()})`;
        document.getElementById('my-hp').innerText = u.hp; document.getElementById('my-cp').innerText = u.cp;
        this.renderStatus('my-status', u); this.renderMinions('my-minions', u);

        document.getElementById('opp-name').innerText = t.name;
        document.getElementById('opp-hp').innerText = t.hp;
        this.renderStatus('opp-status', t); this.renderMinions('opp-minions', t);

        const container = document.getElementById('my-hand');
        container.innerHTML = '';
        u.hand.sort((a,b) => RARITY_VAL[a.rarity] - RARITY_VAL[b.rarity]);

        u.hand.forEach((c, i) => {
            const div = document.createElement('div');
            div.className = `card`; div.setAttribute('data-rarity', c.rarity);
            if(u.cp < c.cost) div.classList.add('disabled'); else div.onclick = () => this.playCard(i);
            
            const imgStyle = `background-image: url('${c.img}'), linear-gradient(135deg, #222, #000)`;
            const aoeTag = c.aoe ? `<div class="aoe-tag">AoE</div>` : '';
            const sbTag = c.sb ? `<div class="sb-tag">SB</div>` : '';

            div.innerHTML = `<div class="card-top"><span>${c.name}</span><span class="card-cost">${c.cost}</span></div>
                             <div class="card-img" style="${imgStyle}">${aoeTag}${sbTag}</div>
                             <div class="card-desc">${c.text}</div>`;
            container.appendChild(div);
        });
    }

    renderMinions(id, player) {
        const el = document.getElementById(id);
        el.innerHTML = '';
        player.minions.forEach(m => {
            let colorClass = 'bronze'; 
            if(m.type==='fire') colorClass='silver';
            if(m.type==='poison') colorClass='purple';
            if(m.name==='Hell Hound') colorClass='green';
            el.innerHTML += `<div class="minion-card ${colorClass}"><div>${m.name}</div><div class="m-hp">${m.hp}</div></div>`;
        });
    }

    renderStatus(elementId, player) {
        const container = document.getElementById(elementId);
        container.innerHTML = '';
        if(player.status.shield > 0) container.innerHTML += `<span class="status-token shield">🛡️ ${player.status.shield}</span>`;
        if(player.status.poison > 0) container.innerHTML += `<span class="status-token poison">☠️ ${player.status.poison}</span>`;
        if(player.status.keg > 0) container.innerHTML += `<span class="status-token keg">💣 ${player.status.keg}</span>`;
        if(player.status.ignite > 0) container.innerHTML += `<span class="status-token ignite">🔥 ${player.status.ignite}</span>`;
        if(player.status.stealth > 0) container.innerHTML += `<span class="status-token stealth">👻 STEALTH</span>`;
        if(player.status.parry) container.innerHTML += `<span class="status-token parry">⚔️ PARRY</span>`;
        if(player.status.bloodDebt > 0) container.innerHTML += `<span class="status-token blooddebt">🩸 ${player.status.bloodDebt}</span>`;
        if(player.status.frozen > 0) container.innerHTML += `<span class="status-token frozen">❄️ FROZEN</span>`;
        if(player.status.haunt > 0) container.innerHTML += `<span class="status-token haunt">👻 ${player.status.haunt}/15</span>`;
        if(player.status.exhaust > 0) container.innerHTML += `<span class="status-token exhaust">🚫 EXHAUSTED</span>`;
        if(player.status.vulnerable > 0) container.innerHTML += `<span class="status-token blooddebt">💔 VULNERABLE</span>`;
        if(player.status.jesterBomb > 0) container.innerHTML += `<span class="status-token jester">🤡 BOMB: ${player.status.jesterBomb}</span>`;
        if(player === this.getActive() && this.combo > 0) container.innerHTML += `<span class="status-token combo">⚡ ${this.combo}</span>`;
    }
}

const Game = new GameEngine();