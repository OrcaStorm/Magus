// Latin Spells Database
const SPELLS = {
    healing: [
        {
            name: "Sanitas",
            phrase: "sanitas corporis",
            translation: "health of the body",
            effect: "Restores 25 health",
            manaCost: 10,
            power: 25
        },
        {
            name: "Vita Renovatio",
            phrase: "vita renovatio magna",
            translation: "great renewal of life",
            effect: "Restores 50 health",
            manaCost: 20,
            power: 50
        },
        {
            name: "Salus Perpetua",
            phrase: "salus perpetua animae",
            translation: "eternal salvation of the soul",
            effect: "Full health restoration",
            manaCost: 35,
            power: 100
        }
    ],
    damage: [
        {
            name: "Ignis Dolor",
            phrase: "ignis dolor hostis",
            translation: "fire pain of the enemy",
            effect: "Deals 30 fire damage",
            manaCost: 15,
            power: 30
        },
        {
            name: "Fulmen Mortis",
            phrase: "fulmen mortis caelestis",
            translation: "heavenly lightning of death",
            effect: "Deals 45 lightning damage",
            manaCost: 25,
            power: 45
        },
        {
            name: "Glacies Destructio",
            phrase: "glacies destructio totalis",
            translation: "total ice destruction",
            effect: "Deals 60 ice damage",
            manaCost: 30,
            power: 60
        },
        {
            name: "Umbra Exitium",
            phrase: "umbra exitium sempiternum",
            translation: "eternal shadow destruction",
            effect: "Deals 80 shadow damage",
            manaCost: 40,
            power: 80
        },
        {
            name: "Flamma",
            phrase: "flamma",
            translation: "flame",
            effect: "Deals 15 fire damage",
            manaCost: 8,
            power: 15
        },
        {
            name: "Sagitta",
            phrase: "sagitta",
            translation: "arrow",
            effect: "Deals 12 piercing damage",
            manaCost: 6,
            power: 12
        },
        {
            name: "Ventus Acutus",
            phrase: "ventus acutus",
            translation: "sharp wind",
            effect: "Deals 18 wind damage",
            manaCost: 10,
            power: 18
        },
        {
            name: "Lapis Ictus",
            phrase: "lapis ictus",
            translation: "stone strike",
            effect: "Deals 20 earth damage",
            manaCost: 12,
            power: 20
        },
        {
            name: "Aqua Torrens",
            phrase: "aqua torrens violenta",
            translation: "violent rushing water",
            effect: "Deals 25 water damage",
            manaCost: 14,
            power: 25
        },
        {
            name: "Tempestas Fulminum",
            phrase: "tempestas fulminum devastantium omnium",
            translation: "storm of all devastating lightnings",
            effect: "Deals 70 lightning damage",
            manaCost: 35,
            power: 70
        },
        {
            name: "Infernus Gehennae",
            phrase: "infernus gehennae aeternae flammarum tormentorum",
            translation: "inferno of eternal flames of hellish torments",
            effect: "Deals 85 infernal damage",
            manaCost: 42,
            power: 85
        },
        {
            name: "Glacierum Apocalypsis",
            phrase: "glacierum apocalypsis universalis congelationis mortis",
            translation: "ice apocalypse of universal freezing death",
            effect: "Deals 90 ice damage",
            manaCost: 45,
            power: 90
        },
        {
            name: "Umbra Nihilum",
            phrase: "umbra nihilum absolutae destructionis omnium existentiarum",
            translation: "shadow void of absolute destruction of all existences",
            effect: "Deals 95 void damage",
            manaCost: 48,
            power: 95
        },
        {
            name: "Stella Mortis",
            phrase: "stella mortis supernova annihilationis cosmicae totalis",
            translation: "death star supernova of total cosmic annihilation",
            effect: "Deals 100 cosmic damage",
            manaCost: 50,
            power: 100
        }
    ],
    shield: [
        {
            name: "Scutum Lucis",
            phrase: "scutum lucis divinae",
            translation: "shield of divine light",
            effect: "Absorbs 40 damage",
            manaCost: 12,
            power: 40
        },
        {
            name: "Murus Magicus",
            phrase: "murus magicus invincibilis",
            translation: "invincible magical wall",
            effect: "Absorbs 70 damage",
            manaCost: 22,
            power: 70
        },
        {
            name: "Aegis Aeterna",
            phrase: "aegis aeterna protectionis",
            translation: "eternal aegis of protection",
            effect: "Absorbs 100 damage",
            manaCost: 35,
            power: 100
        }
    ],
    buff: [
        {
            name: "Fortitudo",
            phrase: "fortitudo mentis corporis",
            translation: "strength of mind and body",
            effect: "Increases damage by 50%",
            manaCost: 18,
            power: 50
        },
        {
            name: "Velocitas Venti",
            phrase: "velocitas venti rapidi",
            translation: "speed of swift wind",
            effect: "Increases mana regeneration by 50%",
            manaCost: 15,
            power: 50
        },
        {
            name: "Sapientia Arcana",
            phrase: "sapientia arcana magistri",
            translation: "arcane wisdom of the master",
            effect: "Reduces mana costs by 30%",
            manaCost: 20,
            power: 30
        }
    ],
    debuff: [
        {
            name: "Tarditas Hostis",
            phrase: "tarditas hostis perpetua",
            translation: "perpetual slowness of the enemy",
            effect: "Slows enemy attacks",
            manaCost: 16,
            power: 40
        },
        {
            name: "Confusio Mentis",
            phrase: "confusio mentis maleficae",
            translation: "confusion of the evil mind",
            effect: "Confuses enemy spells",
            manaCost: 20,
            power: 50
        },
        {
            name: "Maledictio Umbrae",
            phrase: "maledictio umbrae aeternae",
            translation: "curse of eternal shadow",
            effect: "Reduces enemy damage by 60%",
            manaCost: 25,
            power: 60
        },
        {
            name: "Stupor Temporalis",
            phrase: "stupor temporalis immobilitatis totalis",
            translation: "temporal stupor of total immobility",
            effect: "Stuns enemy for 5 seconds",
            manaCost: 30,
            power: 5,
            stunDuration: 5000
        },
        {
            name: "Venenum Mortale",
            phrase: "venenum mortale sanguinis corruptionis",
            translation: "deadly poison of blood corruption",
            effect: "Poisons enemy: 50 damage over 10 seconds",
            manaCost: 28,
            power: 50,
            poisonDuration: 10000
        },
        {
            name: "Concussio Cerebri",
            phrase: "concussio cerebri visus limitati",
            translation: "brain concussion of limited vision",
            effect: "Concusses enemy: tunnel vision and reduced accuracy for 15 seconds",
            manaCost: 32,
            power: 15,
            concussionDuration: 15000
        }
    ],
    cleanse: [
        {
            name: "Purificatio",
            phrase: "purificatio spiritus sancti",
            translation: "purification of the holy spirit",
            effect: "Removes all debuffs",
            manaCost: 14,
            power: 100
        },
        {
            name: "Lux Purissima",
            phrase: "lux purissima caelestis",
            translation: "purest heavenly light",
            effect: "Cleanses and heals 20 HP",
            manaCost: 18,
            power: 20
        },
        {
            name: "Benedictio Divina",
            phrase: "benedictio divina omnipotens",
            translation: "omnipotent divine blessing",
            effect: "Cleanses and grants immunity",
            manaCost: 30,
            power: 100
        }
    ],
    technical: [
        {
            name: "Dissipatio Magica",
            phrase: "dissipatio magica omnium",
            translation: "magical dissipation of all",
            effect: "Dispels all enemy buffs",
            manaCost: 18,
            power: 100
        },
        {
            name: "Nullificatio Aurarum",
            phrase: "nullificatio aurarum hostilium",
            translation: "nullification of hostile auras",
            effect: "Removes enemy magical enhancements",
            manaCost: 22,
            power: 100
        },
        {
            name: "Purgatio Beneficiorum",
            phrase: "purgatio beneficiorum adversarii",
            translation: "purging of adversary's benefits",
            effect: "Cleanses enemy of all positive effects",
            manaCost: 20,
            power: 100
        },
        {
            name: "Fractio Scuti",
            phrase: "fractio scuti magici",
            translation: "breaking of magical shield",
            effect: "Destroys enemy shield completely",
            manaCost: 15,
            power: 999
        },
        {
            name: "Penetratio Barrierae",
            phrase: "penetratio barrierae defensivae",
            translation: "penetration of defensive barrier",
            effect: "Pierces through enemy shields",
            manaCost: 12,
            power: 999
        },
        {
            name: "Destructio Aegis",
            phrase: "destructio aegis protectionis",
            translation: "destruction of protective aegis",
            effect: "Shatters enemy magical defenses",
            manaCost: 16,
            power: 999
        },
        {
            name: "Interruptio Magica",
            phrase: "interruptio magica instantanea",
            translation: "instantaneous magical interruption",
            effect: "Interrupts enemy spellcasting",
            manaCost: 25,
            power: 100
        },
        {
            name: "Deflectio Temporalis",
            phrase: "deflectio temporalis quinque secundorum",
            translation: "temporal deflection of five seconds",
            effect: "Parries all attacks for 5 seconds",
            manaCost: 30,
            power: 5000,
            parryDuration: 5000
        },
        {
            name: "Transmutatio Vitae",
            phrase: "transmutatio vitae et energiae magicae",
            translation: "transmutation of life and magical energy",
            effect: "Convert 50 health to 50 mana",
            manaCost: 0,
            power: 50
        },
        {
            name: "Inversio Potentiae",
            phrase: "inversio potentiae vitalis in magicam",
            translation: "inversion of vital power into magic",
            effect: "Convert 50 mana to 50 health",
            manaCost: 0,
            power: 50
        },
        {
            name: "Libertas Magica",
            phrase: "libertas magica sine pretio",
            translation: "magical freedom without price",
            effect: "Next spell costs no mana but deals self-damage",
            manaCost: 15,
            power: 20
        },
        {
            name: "Speculum Incantamenti",
            phrase: "speculum incantamenti hostilis",
            translation: "mirror of hostile incantation",
            effect: "Copies enemy's next spell at no cost",
            manaCost: 35,
            power: 100
        },
        {
            name: "Omnia Aut Nihil",
            phrase: "omnia aut nihil destinatum est in hoc momento cruciali vitae mortisque",
            translation: "all or nothing is destined in this crucial moment of life and death",
            effect: "150 damage if perfect, random spell if any mistake",
            manaCost: 40,
            power: 150
        },
        {
            name: "Reactio Catenarum",
            phrase: "reactio catenarum elementalium",
            translation: "reaction of elemental chains",
            effect: "5 second typing frenzy: 1 damage per correct letter",
            manaCost: 25,
            power: 1
        }
    ],
    puzzle: [
        {
            name: "Nexus Colorum",
            phrase: "nexus colorum concordia",
            translation: "connection of colors in harmony",
            effect: "Enemy must connect 4 colored wires to matching ports",
            manaCost: 30,
            power: 15,
            puzzleType: "wireConnect",
            puzzleDuration: 15000
        },
        {
            name: "Sequentia Numerorum",
            phrase: "sequentia numerorum crescentium",
            translation: "sequence of growing numbers",
            effect: "Enemy must solve a number sequence puzzle",
            manaCost: 25,
            power: 12,
            puzzleType: "numberSequence",
            puzzleDuration: 12000
        },
        {
            name: "Memoria Symbolorum",
            phrase: "memoria symbolorum antiquorum",
            translation: "memory of ancient symbols",
            effect: "Enemy must memorize and repeat a symbol pattern",
            manaCost: 35,
            power: 18,
            puzzleType: "memoryPattern",
            puzzleDuration: 20000
        },
        {
            name: "Labyrintheus Mentis",
            phrase: "labyrintheus mentis confusae",
            translation: "labyrinth of confused mind",
            effect: "Enemy must navigate a simple maze with arrow keys",
            manaCost: 28,
            power: 14,
            puzzleType: "maze",
            puzzleDuration: 15000
        },
        {
            name: "Calculatio Rapida",
            phrase: "calculatio rapida mathematica",
            translation: "rapid mathematical calculation",
            effect: "Enemy must solve 3 math problems quickly",
            manaCost: 22,
            power: 10,
            puzzleType: "mathQuiz",
            puzzleDuration: 10000
        },
        {
            name: "Ordo Alphabeticus",
            phrase: "ordo alphabeticus litterarum",
            translation: "alphabetical order of letters",
            effect: "Enemy must arrange scrambled letters in order",
            manaCost: 20,
            power: 8,
            puzzleType: "letterSort",
            puzzleDuration: 8000
        },
        {
            name: "Concordia Tonorum",
            phrase: "concordia tonorum musicorum",
            translation: "harmony of musical tones",
            effect: "Enemy must repeat a sequence of musical notes",
            manaCost: 32,
            power: 16,
            puzzleType: "simonSays",
            puzzleDuration: 18000
        },
        {
            name: "Fragmenta Imaginis",
            phrase: "fragmenta imaginis restauranda",
            translation: "image fragments to be restored",
            effect: "Enemy must solve a sliding puzzle",
            manaCost: 38,
            power: 20,
            puzzleType: "slidingPuzzle",
            puzzleDuration: 25000
        }
    ]
};

// Get all spells as a flat array
function getAllSpells() {
    const allSpells = [];
    for (const category in SPELLS) {
        SPELLS[category].forEach(spell => {
            allSpells.push({
                ...spell,
                category: category
            });
        });
    }
    return allSpells;
}

// Get spells by category
function getSpellsByCategory(category) {
    if (category === 'all') {
        return getAllSpells();
    }
    return SPELLS[category] ? SPELLS[category].map(spell => ({
        ...spell,
        category: category
    })) : [];
}

// Get random spell from category
function getRandomSpell(category = 'all') {
    const spells = getSpellsByCategory(category);
    return spells[Math.floor(Math.random() * spells.length)];
}

// Temporary mana restoration phrases (longer, not permanently learned)
const MANA_RESTORATION_PHRASES = [
    {
        name: "Ancient Incantation",
        phrase: "vis arcana flumen perpetuum renovationis spiritualis",
        translation: "arcane force of perpetual flow of spiritual renewal",
        effect: "Restores 30 mana",
        manaRestore: 30
    },
    {
        name: "Mystic Invocation",
        phrase: "energia caelestis infinita per corpus mentis fluens",
        translation: "infinite celestial energy flowing through body and mind",
        effect: "Restores 40 mana",
        manaRestore: 40
    },
    {
        name: "Ethereal Channeling",
        phrase: "potentia elementorum quattuor convergentia in harmonia perfecta",
        translation: "power of four elements converging in perfect harmony",
        effect: "Restores 36 mana",
        manaRestore: 36
    },
    {
        name: "Primordial Restoration",
        phrase: "antiquissima sapientia universalis regenerationis animae corporisque",
        translation: "most ancient universal wisdom of soul and body regeneration",
        effect: "Restores 50 mana",
        manaRestore: 50
    },
    {
        name: "Cosmic Alignment",
        phrase: "stellarum dispositio favorabilis energiae vitalis concentrationem",
        translation: "favorable arrangement of stars for vital energy concentration",
        effect: "Restores 44 mana",
        manaRestore: 44
    },
    {
        name: "Temporal Convergence",
        phrase: "temporis fluxus reversus ad momentum maximae potentiae magicae",
        translation: "reversed flow of time to moment of maximum magical potency",
        effect: "Restores 60 mana",
        manaRestore: 60
    },
    {
        name: "Dimensional Resonance",
        phrase: "vibrationes dimensionalium planorum in synchronia perfecta resonantes",
        translation: "vibrations of dimensional planes resonating in perfect synchrony",
        effect: "Restores 56 mana",
        manaRestore: 56
    },
    {
        name: "Elemental Synthesis",
        phrase: "fusio elementorum primordialium in essentia pura energiae vitalis",
        translation: "fusion of primordial elements into pure essence of vital energy",
        effect: "Restores 70 mana",
        manaRestore: 70
    }
];

// Get random mana restoration phrase
function getRandomManaPhrase() {
    return MANA_RESTORATION_PHRASES[Math.floor(Math.random() * MANA_RESTORATION_PHRASES.length)];
}

// Upgrade spells (lengthy phrases for permanent improvements)
const UPGRADE_SPELLS = [
    {
        name: "Mana Pool Expansion",
        phrase: "expansio perpetua reservatorii energiae magicae spiritualis corporalis",
        translation: "perpetual expansion of the reservoir of spiritual corporeal magical energy",
        effect: "Increases maximum mana by 20",
        upgradeType: "maxMana",
        upgradeValue: 20
    },
    {
        name: "Vitality Enhancement",
        phrase: "melioratio vitalis corporis resistentiae contra omnes formas mortis",
        translation: "vital enhancement of bodily resistance against all forms of death",
        effect: "Increases maximum health by 50",
        upgradeType: "maxHealth",
        upgradeValue: 50
    },
    {
        name: "Arcane Amplification",
        phrase: "amplificatio arcanorum potentiarum omnium incantationum bellicosarum",
        translation: "amplification of arcane powers of all warlike incantations",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Mystical Fortification",
        phrase: "fortificatio mystica defensivarum barrierarum contra omnes hostiles impetus",
        translation: "mystical fortification of defensive barriers against all hostile attacks",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Ethereal Enhancement",
        phrase: "melioratio aetherea omnium magicorum effectuum per dimensiones temporales",
        translation: "ethereal enhancement of all magical effects through temporal dimensions",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Celestial Empowerment",
        phrase: "potentificatio caelestis universalis energiarum magicorum per stellarum influentiam",
        translation: "celestial universal empowerment of magical energies through stellar influence",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Primordial Mastery",
        phrase: "magistratus primordialis omnium elementorum fundamentalium naturae universalis",
        translation: "primordial mastery of all fundamental elements of universal nature",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Transcendent Wisdom",
        phrase: "sapientia transcendens infinitarum possibilitatum magicae artis supremae",
        translation: "transcendent wisdom of infinite possibilities of supreme magical art",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    },
    {
        name: "Dimensional Convergence",
        phrase: "convergentia dimensionalis omnium planorum existentiae pro maximis effectibus magicis",
        translation: "dimensional convergence of all planes of existence for maximum magical effects",
        effect: "Increases all spell effectiveness by 10%",
        upgradeType: "spellPower",
        upgradeValue: 10
    }
];

// Get random upgrade spell
function getRandomUpgradeSpell() {
    return UPGRADE_SPELLS[Math.floor(Math.random() * UPGRADE_SPELLS.length)];
}

// Enemy spell databases
const ENEMY_HEALING_SPELLS = [
    {
        name: "Sanitas Robotica",
        phrase: "sanitas robotica mechanica",
        translation: "robotic mechanical health",
        healAmount: [20, 35]
    },
    {
        name: "Renovatio Artificialis",
        phrase: "renovatio artificialis corporis",
        translation: "artificial renewal of the body",
        healAmount: [25, 40]
    },
    {
        name: "Restauratio Systematis",
        phrase: "restauratio systematis vitalis",
        translation: "restoration of vital systems",
        healAmount: [30, 50]
    },
    {
        name: "Regeneratio Circuitorum",
        phrase: "regeneratio circuitorum energiae",
        translation: "regeneration of energy circuits",
        healAmount: [15, 30]
    }
];

const ENEMY_SHIELD_SPELLS = [
    {
        name: "Scutum Mechanicum",
        phrase: "scutum mechanicum defensivum",
        translation: "defensive mechanical shield",
        shieldAmount: [30, 50]
    },
    {
        name: "Barriera Digitalis",
        phrase: "barriera digitalis protectionis",
        translation: "digital barrier of protection",
        shieldAmount: [40, 60]
    },
    {
        name: "Murus Electronicus",
        phrase: "murus electronicus invincibilis",
        translation: "invincible electronic wall",
        shieldAmount: [25, 45]
    },
    {
        name: "Aegis Technologicus",
        phrase: "aegis technologicus supremus",
        translation: "supreme technological aegis",
        shieldAmount: [50, 70]
    }
];

const ENEMY_BUFF_SPELLS = [
    {
        name: "Potentia Artificialis",
        phrase: "potentia artificialis maxima",
        translation: "maximum artificial power",
        effect: "damage boost"
    },
    {
        name: "Acceleratio Processorum",
        phrase: "acceleratio processorum computationalium",
        translation: "acceleration of computational processes",
        effect: "speed boost"
    },
    {
        name: "Optimizatio Systematis",
        phrase: "optimizatio systematis bellici",
        translation: "optimization of war systems",
        effect: "efficiency boost"
    }
];

const ENEMY_CLEANSE_SPELLS = [
    {
        name: "Purificatio Systematis",
        phrase: "purificatio systematis corruptionis",
        translation: "purification of system corruption",
        effect: "removes debuffs"
    },
    {
        name: "Restauratio Codicum",
        phrase: "restauratio codicum originalium",
        translation: "restoration of original codes",
        effect: "cleanses all negative effects"
    },
    {
        name: "Defragmentatio Mentis",
        phrase: "defragmentatio mentis artificialis",
        translation: "defragmentation of artificial mind",
        effect: "clears system errors"
    }
];

const ENEMY_EMERGENCY_SPELLS = [
    {
        name: "Protocollum Emergentiae",
        phrase: "protocollum emergentiae vitalis activatum",
        translation: "vital emergency protocol activated",
        healAmount: [40, 60],
        effect: "emergency healing"
    },
    {
        name: "Backup Restauratio",
        phrase: "backup restauratio systematis critici",
        translation: "backup restoration of critical systems",
        healAmount: [35, 55],
        effect: "critical system restore"
    }
];

// Get random enemy spells
function getRandomEnemyHealingSpell() {
    return ENEMY_HEALING_SPELLS[Math.floor(Math.random() * ENEMY_HEALING_SPELLS.length)];
}

function getRandomEnemyShieldSpell() {
    return ENEMY_SHIELD_SPELLS[Math.floor(Math.random() * ENEMY_SHIELD_SPELLS.length)];
}

function getRandomEnemyBuffSpell() {
    return ENEMY_BUFF_SPELLS[Math.floor(Math.random() * ENEMY_BUFF_SPELLS.length)];
}

function getRandomEnemyCleanseSpell() {
    return ENEMY_CLEANSE_SPELLS[Math.floor(Math.random() * ENEMY_CLEANSE_SPELLS.length)];
}

function getRandomEnemyEmergencySpell() {
    return ENEMY_EMERGENCY_SPELLS[Math.floor(Math.random() * ENEMY_EMERGENCY_SPELLS.length)];
}