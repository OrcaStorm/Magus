// Game State
class GameState {
    constructor() {
        this.playerHealth = 200;
        this.maxHealth = 200;
        this.playerMana = 100;
        this.maxMana = 100;
        this.currentSpell = null;
        this.learnedSpells = new Set();
        this.activeBuffs = [];
        this.activeDebuffs = [];
        this.shield = 0;
        this.gameStarted = false;
        this.particles = [];

        // Enemy state
        this.enemyHealth = 200;
        this.enemyMaxHealth = 200;
        this.enemyMana = 100;
        this.enemyMaxMana = 100;
        this.enemyShield = 0;
        this.enemyBuffs = [];
        this.enemyDebuffs = [];
        this.enemyAttackTimer = 0;
        this.enemyAttackCooldown = 12000; // 12 seconds (increased from 8)

        // Game mode
        this.currentMode = 'learn'; // 'learn', 'cast', 'mana', or 'upgrade'

        // Upgrade system
        this.spellPowerBonus = 0; // Percentage bonus to all spells
        this.upgradeCount = 0;

        // Player buff tracking
        this.playerBuffs = [];
        this.playerFortitudo = false;
        this.playerFortitudoEndTime = 0;
        this.playerVelocitas = false;
        this.playerVelocitasEndTime = 0;
        this.playerSapientia = false;
        this.playerSapientiaEndTime = 0;

        // Player parry system
        this.playerParrying = false;
        this.playerParryEndTime = 0;

        // Advanced spell mechanics
        this.nextSpellFree = false;
        this.mirrorSpellActive = false;
        this.mirrorSpell = null;
        this.chainReactionActive = false;
        this.chainReactionEndTime = 0;
        this.backspaceBurnActive = false;
        this.playerStunEndTime = 0;
        this.playerPoisoned = false;
        this.playerPoisonEndTime = 0;
        this.playerSlowed = false;
        this.playerSlowEndTime = 0;
        this.playerWeakened = false;
        this.playerWeakenEndTime = 0;
        this.playerConfused = false;
        this.playerConfusedEndTime = 0;
        this.playerConcussed = false;
        this.playerConcussionEndTime = 0;

        // Enemy status effects
        this.enemyStunned = false;
        this.enemyStunEndTime = 0;
        this.enemyPoisoned = false;
        this.enemyPoisonEndTime = 0;
        this.enemyPoisonDamage = 0;
        this.enemyConcussed = false;
        this.enemyConcussionEndTime = 0;

        // Enemy AI spellcasting
        this.enemyShield = 0;
        this.enemyCanCastSpells = true;
        this.enemyLastSpellTime = 0;
        this.enemySpellCooldown = 15000; // 15 seconds between spells

        // Enemy debuff tracking
        this.enemyDebuffs = [];
        this.enemySlowed = false;
        this.enemyConfused = false;
        this.enemyWeakened = false;
    }

    updateUI() {
        // Update health bar
        const healthPercentage = (this.playerHealth / this.maxHealth) * 100;
        document.getElementById('playerHealth').style.width = healthPercentage + '%';
        document.getElementById('healthText').textContent = `${this.playerHealth}/${this.maxHealth}`;

        // Update mana bar
        const manaPercentage = (this.playerMana / this.maxMana) * 100;
        document.getElementById('playerMana').style.width = manaPercentage + '%';
        document.getElementById('manaText').textContent = `${this.playerMana}/${this.maxMana}`;

        // Update enemy health bar
        const enemyHealthPercentage = (this.enemyHealth / this.enemyMaxHealth) * 100;
        document.getElementById('enemyHealth').style.width = enemyHealthPercentage + '%';
        document.getElementById('enemyHealthText').textContent = `${this.enemyHealth}/${this.enemyMaxHealth}`;

        // Update enemy mana bar
        const enemyManaPercentage = (this.enemyMana / this.enemyMaxMana) * 100;
        document.getElementById('enemyMana').style.width = enemyManaPercentage + '%';
        document.getElementById('enemyManaText').textContent = `${this.enemyMana}/${this.enemyMaxMana}`;
    }

    takeDamage(amount) {
        // Check if player is parrying
        if (this.playerParrying && Date.now() < this.playerParryEndTime) {
            this.showEffect(`⚔️ PARRIED! Attack nullified!`, '#ffd700');
            return; // No damage taken
        }

        if (this.shield > 0) {
            const absorbed = Math.min(this.shield, amount);
            this.shield -= absorbed;
            amount -= absorbed;
            this.showEffect(`Shield absorbed ${absorbed} damage!`, '#60a5fa');
        }

        if (amount > 0) {
            this.playerHealth = Math.max(0, this.playerHealth - amount);
            this.showEffect(`-${amount} HP`, '#f87171');
        }

        this.updateUI();

        if (this.playerHealth <= 0) {
            this.gameOver();
        }
    }

    heal(amount) {
        const healed = Math.min(amount, this.maxHealth - this.playerHealth);
        this.playerHealth += healed;
        this.showEffect(`+${healed} HP`, '#4ade80');
        this.updateUI();
    }

    useMana(amount) {
        // Safety check to prevent NaN
        if (isNaN(amount) || amount === undefined || amount === null) {
            console.warn('Invalid mana amount:', amount);
            return true; // Don't block spell casting for invalid amounts
        }

        this.playerMana = Math.max(0, this.playerMana - amount);
        this.updateUI();
        return this.playerMana >= 0;
    }

    restoreMana(amount) {
        // Safety check to prevent NaN
        if (isNaN(amount) || amount === undefined || amount === null) {
            console.warn('Invalid mana restore amount:', amount);
            return;
        }

        const oldMana = this.playerMana;
        this.playerMana = Math.min(this.maxMana, this.playerMana + amount);
        const actualRestore = this.playerMana - oldMana;

        if (actualRestore > 0) {
            this.showEffect(`+${actualRestore} Mana`, '#6366f1');
        }

        this.updateUI();
    }

    addShield(amount) {
        this.shield += amount;
        this.showEffect(`+${amount} Shield`, '#60a5fa');
    }

    damageEnemy(amount) {
        if (this.enemyShield > 0) {
            const absorbed = Math.min(this.enemyShield, amount);
            this.enemyShield -= absorbed;
            amount -= absorbed;
            this.showEffect(`Enemy shield absorbed ${absorbed}!`, '#60a5fa');
        }

        if (amount > 0) {
            this.enemyHealth = Math.max(0, this.enemyHealth - amount);
            this.showEffect(`Enemy -${amount} HP`, '#f87171');
        }

        this.updateUI();

        if (this.enemyHealth <= 0) {
            this.victory();
        }
    }

    enemyAttack() {
        // Check if enemy is stunned
        if (this.enemyStunned && Date.now() < this.enemyStunEndTime) {
            this.showEffect('🤖 Enemy is stunned!', '#a78bfa');
            return;
        }

        const damage = Math.floor(Math.random() * 15) + 8; // 8-22 damage (reduced from 10-30)
        this.takeDamage(damage);
        this.showEffect(`🤖 Arcane Bot attacks!`, '#dc2626');
    }

    enemyHeal(amount) {
        const healed = Math.min(amount, this.enemyMaxHealth - this.enemyHealth);
        this.enemyHealth += healed;
        this.showEffect(`🤖 Enemy heals +${healed} HP`, '#4ade80');
        this.updateUI();
    }

    enemyAddShield(amount) {
        this.enemyShield += amount;
        this.showEffect(`🤖 Enemy gains +${amount} Shield`, '#60a5fa');
    }

    enemyUseMana(amount) {
        this.enemyMana = Math.max(0, this.enemyMana - amount);
        this.updateUI();
        return this.enemyMana >= 0;
    }

    enemyRestoreMana(amount) {
        const oldMana = this.enemyMana;
        this.enemyMana = Math.min(this.enemyMaxMana, this.enemyMana + amount);
        const actualRestore = this.enemyMana - oldMana;
        this.updateUI();
        return actualRestore;
    }

    enemyCastSpell() {
        // Check if enemy can cast spells (not stunned, cooldown ready, has mana, not puzzle-locked)
        if (this.enemyStunned || Date.now() < this.enemyLastSpellTime + this.enemySpellCooldown || !this.enemyCanCastSpells) {
            return false;
        }

        // Apply slow debuff - increase spell cooldown by 50%
        let actualCooldown = this.enemySpellCooldown;
        if (this.enemySlowed && Date.now() < this.enemySlowEndTime) {
            actualCooldown = Math.floor(this.enemySpellCooldown * 1.5);
        }

        if (Date.now() < this.enemyLastSpellTime + actualCooldown) {
            return false;
        }

        // Check if enemy has enough mana for basic spells (minimum 15 mana)
        if (this.enemyMana < 15) {
            return false;
        }

        // Determine what spell to cast based on enemy's condition
        const healthPercent = (this.enemyHealth / this.enemyMaxHealth) * 100;
        const hasShield = this.enemyShield > 0;
        const hasDebuffs = this.enemyPoisoned || this.enemySlowed || this.enemyConfused || this.enemyWeakened;

        let spellChoice = '';
        let priority = 0;

        // CRITICAL HEALTH - Emergency healing (highest priority)
        if (healthPercent < 15) {
            spellChoice = 'emergency';
            priority = 100;
            this.showEffect('🤖 "CRITICAL SYSTEMS FAILING!"', '#ff0000');
        }
        // DEBUFF CLEANSING - High priority when debuffed
        else if (hasDebuffs && Math.random() < 0.9) {
            spellChoice = 'cleanse';
            priority = 80;
            this.showEffect('🤖 "PURGING SYSTEM ERRORS..."', '#ffd700');
        }
        // LOW HEALTH - More aggressive healing at 60 HP threshold
        else if (this.enemyHealth <= 60 && Math.random() < 0.9) {
            spellChoice = 'heal';
            priority = 75;
            if (this.enemyHealth <= 40) {
                this.showEffect('🤖 "SYSTEMS COMPROMISED - HEALING PRIORITY!"', '#ff8800');
            }
        }
        // NO SHIELD - Defensive priority
        else if (!hasShield && healthPercent < 80 && Math.random() < 0.7) {
            spellChoice = 'shield';
            priority = 60;
        }
        // MODERATE HEALTH - Still some healing chance
        else if (healthPercent < 80 && Math.random() < 0.6) {
            spellChoice = Math.random() < 0.7 ? 'heal' : 'buff';
            priority = 50;
        }
        // GOOD HEALTH - Offensive spells (damage, debuffs, technical, or buffs)
        else if (Math.random() < 0.7) {
            const offensiveChoice = Math.random();
            if (offensiveChoice < 0.4) {
                spellChoice = 'damage';
            } else if (offensiveChoice < 0.65) {
                spellChoice = 'debuff';
            } else if (offensiveChoice < 0.8) {
                spellChoice = 'technical';
            } else {
                spellChoice = 'buff';
            }
            priority = 30;
        }
        else {
            // Default to damage spell instead of basic attack
            spellChoice = 'damage';
            priority = 20;
        }

        // Cast the chosen spell
        this.enemyLastSpellTime = Date.now();

        switch (spellChoice) {
            case 'emergency':
                // Use the strongest healing spell for emergencies
                const emergencySpell = SPELLS.healing[2]; // Salus Perpetua - full health restoration
                const emergencyHeal = Math.min(emergencySpell.power, this.enemyMaxHealth - this.enemyHealth);
                this.enemyHeal(emergencyHeal);
                this.showEffect(`🤖 "${emergencySpell.phrase}"`, '#ff4444');
                this.showEffect(`🤖 ${emergencySpell.name}!`, '#4ade80');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(emergencySpell.name);
                break;

            case 'cleanse':
                // Use player cleanse spells
                const cleanseSpells = SPELLS.cleanse;
                const cleanseSpell = cleanseSpells[Math.floor(Math.random() * cleanseSpells.length)];
                this.enemyCleanse();
                this.showEffect(`🤖 "${cleanseSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${cleanseSpell.name}!`, '#34d399');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(cleanseSpell.name);
                break;

            case 'heal':
                // Use player healing spells
                const healingSpells = SPELLS.healing;
                const healSpell = healingSpells[Math.floor(Math.random() * healingSpells.length)];
                this.enemyHeal(healSpell.power);
                this.showEffect(`🤖 "${healSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${healSpell.name}!`, '#4ade80');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(healSpell.name);
                break;

            case 'shield':
                // Use player shield spells
                const shieldSpells = SPELLS.shield;
                const shieldSpell = shieldSpells[Math.floor(Math.random() * shieldSpells.length)];
                this.enemyAddShield(shieldSpell.power);
                this.showEffect(`🤖 "${shieldSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${shieldSpell.name}!`, '#60a5fa');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(shieldSpell.name);
                break;

            case 'buff':
                // Use player buff spells
                const buffSpells = SPELLS.buff;
                const buffSpell = buffSpells[Math.floor(Math.random() * buffSpells.length)];
                this.showEffect(`🤖 "${buffSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${buffSpell.name}!`, '#fbbf24');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(buffSpell.name);
                break;

            case 'damage':
                // Use player damage spells to attack
                const damageSpells = SPELLS.damage;
                const damageSpell = damageSpells[Math.floor(Math.random() * damageSpells.length)];

                // Apply damage to player (enemy casts damage spells on player)
                let actualDamage = damageSpell.power;

                // Apply weakness debuff - reduce damage by 60%
                if (this.enemyWeakened && Date.now() < this.enemyWeakenEndTime) {
                    actualDamage = Math.floor(actualDamage * 0.4); // 60% reduction
                    this.showEffect(`Weakness reduces damage: ${damageSpell.power} → ${actualDamage}`, '#fb923c');
                }

                // Apply confusion debuff - 30% chance to miss completely
                if (this.enemyConfused && Date.now() < this.enemyConfusedEndTime && Math.random() < 0.3) {
                    this.showEffect(`🤖 Confusion causes spell to miss!`, '#a78bfa');
                    actualDamage = 0;
                }

                // Apply concussion debuff - 40% chance to miss due to tunnel vision
                if (this.enemyConcussed && Date.now() < this.enemyConcussionEndTime && Math.random() < 0.4) {
                    this.showEffect(`🤖 Concussion causes tunnel vision miss!`, '#8b5cf6');
                    actualDamage = 0;
                }

                if (actualDamage > 0) {
                    this.takeDamage(actualDamage);
                }

                this.showEffect(`🤖 "${damageSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${damageSpell.name}! -${actualDamage} HP`, '#f87171');
                // Show indicator
                if (window.game) window.game.showEnemySpellIndicator(damageSpell.name);
                break;

            case 'debuff':
                // Use player debuff spells (but apply to player instead of enemy)
                const debuffSpells = SPELLS.debuff;
                const debuffSpell = debuffSpells[Math.floor(Math.random() * debuffSpells.length)];

                // Apply confusion debuff - 50% chance to cast wrong spell
                if (this.enemyConfused && Date.now() < this.enemyConfusedEndTime && Math.random() < 0.5) {
                    this.showEffect(`🤖 Confusion causes spell misfire!`, '#a78bfa');
                    // Cast a random spell instead
                    const randomSpells = [...SPELLS.healing, ...SPELLS.shield];
                    const randomSpell = randomSpells[Math.floor(Math.random() * randomSpells.length)];
                    if (randomSpell.category === 'healing') {
                        this.enemyHeal(randomSpell.power);
                    } else {
                        this.enemyAddShield(randomSpell.power);
                    }
                    this.showEffect(`🤖 Casts ${randomSpell.name} instead!`, '#a78bfa');
                    if (window.game) window.game.showEnemySpellIndicator(`${debuffSpell.name} → ${randomSpell.name}`);
                    break;
                }

                this.showEffect(`🤖 "${debuffSpell.phrase}"`, '#ffd700');
                this.showEffect(`🤖 ${debuffSpell.name}! You are debuffed!`, '#a78bfa');

                // Apply debuff to player with 10 second duration
                const duration = 10000; // 10 seconds for all debuffs

                // Apply the debuff
                if (window.game) {
                    window.game.applyPlayerDebuff(debuffSpell.name, duration);
                    window.game.showEnemySpellIndicator(debuffSpell.name);
                }
                break;

            case 'technical':
                // Use player technical spells
                const technicalSpells = SPELLS.technical;
                const techSpell = technicalSpells[Math.floor(Math.random() * technicalSpells.length)];

                if (this.enemyMana >= techSpell.manaCost) {
                    this.enemyUseMana(techSpell.manaCost);

                    // Apply technical spell effects
                    if (techSpell.name === 'Fractio Scuti' || techSpell.name === 'Penetratio Barrierae' || techSpell.name === 'Destructio Aegis') {
                        // Shield breaking spells - target player shield
                        if (window.game && window.game.gameState.shield > 0) {
                            const shieldBroken = window.game.gameState.shield;
                            window.game.gameState.shield = 0;
                            this.showEffect(`🤖 Player shield destroyed! (${shieldBroken} shield removed)`, '#f59e0b');
                        } else {
                            this.showEffect(`🤖 No player shield to break!`, '#94a3b8');
                        }
                    } else if (techSpell.name === 'Interruptio Magica') {
                        // Interrupt spell - reset player's typing progress
                        if (window.game) {
                            window.game.spellInput.value = '';
                            window.game.currentInput = '';
                            window.game.correctChars = 0;
                            window.game.updateProgress();
                            this.showEffect(`🤖 Player spellcasting interrupted!`, '#f59e0b');
                        }
                    } else if (techSpell.name === 'Deflectio Temporalis') {
                        // Enemy can't really parry player attacks in the same way, so this becomes a brief damage reduction
                        this.showEffect(`🤖 Enemy enters defensive stance!`, '#ffd700');
                    } else {
                        // Dispel spells - remove player buffs
                        if (window.game) {
                            // Remove player buffs
                            window.game.gameState.playerFortitudo = false;
                            window.game.gameState.playerVelocitas = false;
                            window.game.gameState.playerSapientia = false;
                            window.game.gameState.playerParrying = false; // Also remove parry
                            this.showEffect(`🤖 Player buffs dispelled!`, '#f59e0b');
                        }
                    }

                    this.showEffect(`🤖 "${techSpell.phrase}"`, '#ffd700');
                    this.showEffect(`🤖 ${techSpell.name}!`, '#f59e0b');
                    // Show indicator
                    if (window.game) window.game.showEnemySpellIndicator(techSpell.name);
                }
                break;
        }

        return true;
    }

    enemyCleanse() {
        // Remove all debuffs except stun (stun can't be cleansed)
        if (this.enemyPoisoned) {
            this.enemyPoisoned = false;
            this.enemyPoisonEndTime = 0;
            this.showEffect('🤖 Poison cleansed!', '#34d399');
        }

        if (this.enemySlowed) {
            this.enemySlowed = false;
            this.enemySlowEndTime = 0;
            this.showEffect('🤖 Slow cleansed!', '#34d399');
        }

        if (this.enemyConfused) {
            this.enemyConfused = false;
            this.enemyConfusedEndTime = 0;
            this.showEffect('🤖 Confusion cleansed!', '#34d399');
        }

        if (this.enemyWeakened) {
            this.enemyWeakened = false;
            this.enemyWeakenEndTime = 0;
            this.showEffect('🤖 Weakness cleansed!', '#34d399');
        }

        this.enemyDebuffs = [];
        this.showEffect('🤖 All debuffs removed!', '#34d399');
    }

    victory() {
        const overlay = document.getElementById('gameOverlay');
        const title = document.getElementById('overlayTitle');
        const text = document.getElementById('overlayText');
        const button = document.getElementById('startButton');

        title.textContent = '🎉 Victory! 🎉';
        text.textContent = `You have defeated the Arcane Bot! Your mastery of Latin magic proves superior. You learned ${this.learnedSpells.size} spells in this battle!`;
        button.textContent = 'Fight Again';

        overlay.style.display = 'flex';
        this.gameStarted = false;
    }

    showEffect(text, color) {
        // Show effects in the canvas area (the empty orange-bordered box)
        const canvas = document.getElementById('gameCanvas');

        // Create effect element
        const effect = document.createElement('div');
        effect.textContent = text;
        effect.style.position = 'absolute';
        effect.style.color = color;
        effect.style.fontSize = '1.2em';
        effect.style.fontWeight = 'bold';
        effect.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '10';
        effect.style.opacity = '1';
        effect.style.transition = 'all 1.5s ease-out';

        // Position randomly within the canvas area
        const randomX = Math.random() * (canvas.offsetWidth - 200) + 100;
        const randomY = Math.random() * (canvas.offsetHeight - 100) + 50;

        effect.style.left = randomX + 'px';
        effect.style.top = randomY + 'px';

        // Add to canvas container
        canvas.parentElement.style.position = 'relative';
        canvas.parentElement.appendChild(effect);

        // Animate and remove
        setTimeout(() => {
            effect.style.opacity = '0';
            effect.style.transform = 'translateY(-30px) scale(1.2)';
        }, 100);

        setTimeout(() => {
            if (effect.parentElement) {
                effect.parentElement.removeChild(effect);
            }
        }, 1600);
    }

    gameOver() {
        const overlay = document.getElementById('gameOverlay');
        const title = document.getElementById('overlayTitle');
        const text = document.getElementById('overlayText');
        const button = document.getElementById('startButton');

        title.textContent = '💀 Defeat! 💀';
        text.textContent = `The Arcane Bot has overwhelmed you! Your magical energy is depleted. You learned ${this.learnedSpells.size} spells before falling in battle.`;
        button.textContent = 'Try Again';

        overlay.style.display = 'flex';
        this.gameStarted = false;
    }
}

// Typing Game Logic
class TypingGame {
    constructor() {
        this.gameState = new GameState();
        this.currentInput = '';
        this.targetPhrase = '';
        this.correctChars = 0;
        this.startTime = null;
        this.wpm = 0;

        // Anti-cheat tracking
        this.keyPresses = [];
        this.lastKeyTime = 0;
        this.suspiciousActivity = 0;
        this.cheatPenalty = 0;

        // Input handling flag
        this.updatingInput = false;

        this.initializeElements();
        this.setupEventListeners();
        this.loadSpellBook();
    }

    initializeElements() {
        this.spellInput = document.getElementById('spellInput');
        this.latinPhrase = document.getElementById('latinPhrase');
        this.translation = document.getElementById('translation');
        this.currentSpellName = document.getElementById('currentSpellName');
        this.currentSpellType = document.getElementById('currentSpellType');
        this.typingFeedback = document.getElementById('typingFeedback');
        this.spellProgress = document.getElementById('spellProgress');
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.modeTitle = document.getElementById('modeTitle');
        this.spellCounter = document.getElementById('spellCounter');
        this.upgradeCounter = document.getElementById('upgradeCounter');
        this.enemyShieldDisplay = document.getElementById('enemyShieldDisplay');
        this.enemySpellIndicator = document.getElementById('enemySpellIndicator');
        this.playerDebuffs = document.getElementById('playerDebuffs');
        this.playerBuffs = document.getElementById('playerBuffs');
        this.playerShieldDisplay = document.getElementById('playerShieldDisplay');
        this.enemyBuffs = document.getElementById('enemyBuffs');
        this.enemyDebuffs = document.getElementById('enemyDebuffs');
        this.debuffOverlay = document.getElementById('debuffOverlay');
        this.debuffIcon = document.getElementById('debuffIcon');
        this.debuffTitle = document.getElementById('debuffTitle');
        this.debuffMessage = document.getElementById('debuffMessage');
        this.debuffTimer = document.getElementById('debuffTimer');
        this.debuffProgressFill = document.getElementById('debuffProgressFill');
        this.spellInterface = document.querySelector('.spell-interface');
    }

    setupEventListeners() {
        // Start button
        document.getElementById('startButton').addEventListener('click', () => {
            this.startGame();
        });

        // Typing input with confusion handling
        this.spellInput.addEventListener('input', (e) => {
            // Don't process if we're in the middle of updating the input value
            if (this.updatingInput) return;

            let inputValue = e.target.value;

            // Apply confusion effect - invert keyboard input
            if (this.gameState.playerConfused && Date.now() < this.gameState.playerConfusedEndTime) {
                const invertedValue = this.invertKeyboardInput(inputValue);
                // Update the input field to show the inverted text
                this.updatingInput = true;
                e.target.value = invertedValue;
                this.updatingInput = false;
                inputValue = invertedValue;
            }

            this.handleTyping(inputValue);
        });

        // Anti-cheat: Detect paste events
        this.spellInput.addEventListener('paste', (e) => {
            e.preventDefault();
            this.handleCheatAttempt('paste');
        });

        // Anti-cheat: Detect right-click context menu
        this.spellInput.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });

        // Anti-cheat: Track typing patterns
        this.spellInput.addEventListener('keydown', (e) => {
            this.trackKeyPress(e);
        });

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectCategory(e.target.dataset.category);
            });
        });

        // Mode buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });

        // Spell cards
        document.addEventListener('click', (e) => {
            if (e.target.closest('.spell-card')) {
                const spellCard = e.target.closest('.spell-card');
                const spellName = spellCard.querySelector('.spell-card-name').textContent;
                this.selectSpellByName(spellName);
            }
        });
    }

    startGame() {
        document.getElementById('gameOverlay').style.display = 'none';
        this.gameState = new GameState();
        this.gameState.gameStarted = true;

        // Reset to learning mode
        this.switchMode('learn');

        this.gameState.updateUI();
        this.newSpell();
        this.spellInput.focus();
        this.startEnemySpawning();
        this.startManaRegeneration();
        this.updateSpellCounter();
        this.updateUpgradeCounter();
        this.updateEnemyShieldDisplay();
        this.updatePlayerShieldDisplay();
        this.updatePlayerBuffDisplay();
        this.updatePlayerDebuffDisplay();
        this.updateEnemyStatusDisplay();
        this.updateSpellBook(); // Reset spell book display
    }

    newSpell() {
        // Choose spell based on current mode
        if (this.gameState.currentMode === 'learn') {
            // Learning mode: get any spell (prioritize unknown ones)
            const allSpells = getAllSpells();
            const unknownSpells = allSpells.filter(spell => !this.gameState.learnedSpells.has(spell.name));

            if (unknownSpells.length > 0) {
                // Prioritize unknown spells
                this.gameState.currentSpell = unknownSpells[Math.floor(Math.random() * unknownSpells.length)];
            } else {
                // All spells learned, pick any spell
                this.gameState.currentSpell = getRandomSpell();
            }
        } else if (this.gameState.currentMode === 'cast') {
            // Casting mode: only use known spells
            const allSpells = getAllSpells();
            const knownSpells = allSpells.filter(spell => this.gameState.learnedSpells.has(spell.name));

            if (knownSpells.length === 0) {
                // No spells learned yet, force learning mode
                this.switchMode('learn');
                return;
            }

            this.gameState.currentSpell = knownSpells[Math.floor(Math.random() * knownSpells.length)];
        } else if (this.gameState.currentMode === 'mana') {
            // Mana restoration mode: get random mana phrase
            this.gameState.currentSpell = getRandomManaPhrase();
        } else if (this.gameState.currentMode === 'upgrade') {
            // Upgrade mode: get random upgrade spell
            this.gameState.currentSpell = getRandomUpgradeSpell();
        }

        this.targetPhrase = this.gameState.currentSpell.phrase;
        this.currentInput = '';
        this.correctChars = 0;
        this.startTime = null;

        // Reset anti-cheat tracking for new spell
        this.keyPresses = [];
        this.lastKeyTime = 0;
        this.suspiciousActivity = 0;

        this.updateSpellDisplay();
        this.spellInput.value = '';
        this.spellInput.focus();
        this.updateProgress();
    }

    updateSpellDisplay() {
        const spell = this.gameState.currentSpell;
        this.currentSpellName.textContent = spell.name;

        if (this.gameState.currentMode === 'mana') {
            this.currentSpellType.textContent = '(Mana Restoration)';
        } else if (this.gameState.currentMode === 'upgrade') {
            this.currentSpellType.textContent = '(Power Upgrade)';
        } else {
            this.currentSpellType.textContent = `(${spell.category.charAt(0).toUpperCase() + spell.category.slice(1)})`;
        }

        this.latinPhrase.textContent = spell.phrase;

        // Show different information based on mode
        if (this.gameState.currentMode === 'learn') {
            this.translation.textContent = `"${spell.translation}"`;
            this.translation.style.display = 'block';
        } else if (this.gameState.currentMode === 'cast') {
            this.translation.textContent = `"${spell.translation}" - ${spell.effect}`;
            this.translation.style.display = 'block';
        } else if (this.gameState.currentMode === 'mana') {
            this.translation.textContent = `"${spell.translation}" - ${spell.effect}`;
            this.translation.style.display = 'block';
        } else if (this.gameState.currentMode === 'upgrade') {
            this.translation.textContent = `"${spell.translation}" - ${spell.effect}`;
            this.translation.style.display = 'block';
        }
    }

    handleTyping(input) {
        if (!this.gameState.gameStarted) return;

        this.currentInput = input.toLowerCase();
        const target = this.targetPhrase.toLowerCase();

        if (!this.startTime) {
            this.startTime = Date.now();
        }

        // Check if input matches the beginning of target
        let isCorrect = true;
        for (let i = 0; i < this.currentInput.length; i++) {
            if (this.currentInput[i] !== target[i]) {
                isCorrect = false;
                break;
            }
        }

        if (isCorrect) {
            this.correctChars = this.currentInput.length;
            this.typingFeedback.textContent = '';
            this.typingFeedback.className = 'typing-feedback correct';

            // Check if spell is complete
            if (this.currentInput === target) {
                this.castSpell();
            }
        } else {
            this.typingFeedback.textContent = 'Incorrect spelling - magic fizzles!';
            this.typingFeedback.className = 'typing-feedback incorrect';
        }

        this.updateProgress();
        this.calculateWPM();
    }

    updateProgress() {
        const progress = (this.correctChars / this.targetPhrase.length) * 100;
        this.spellProgress.style.width = progress + '%';
    }

    calculateWPM() {
        if (!this.startTime) return;

        const timeElapsed = (Date.now() - this.startTime) / 1000 / 60; // minutes
        const wordsTyped = this.correctChars / 5; // standard: 5 chars = 1 word
        this.wpm = Math.round(wordsTyped / timeElapsed);
    }

    castSpell() {
        const spell = this.gameState.currentSpell;

        // Calculate actual mana cost (with Sapientia buff reduction)
        let actualManaCost = spell.manaCost || 0;
        if (this.gameState.playerSapientia && Date.now() < this.gameState.playerSapientiaEndTime) {
            actualManaCost = Math.floor(actualManaCost * 0.7); // 30% reduction
        }

        // Mana restoration and upgrade spells don't cost mana
        if (this.gameState.currentMode !== 'mana' && this.gameState.currentMode !== 'upgrade') {
            // Check mana cost for regular spells
            if (this.gameState.playerMana < actualManaCost) {
                this.typingFeedback.textContent = 'Not enough mana!';
                this.typingFeedback.className = 'typing-feedback incorrect';
                return;
            }

            // Use mana for regular spells
            this.gameState.useMana(actualManaCost);

            // Show mana cost reduction if Sapientia is active
            if (actualManaCost < spell.manaCost) {
                this.gameState.showEffect(`Mana cost reduced: ${spell.manaCost} → ${actualManaCost}`, '#9333ea');
            }
        }

        // Apply spell effect
        if (this.gameState.currentMode === 'mana') {
            // Restore mana instead of casting spell
            this.gameState.restoreMana(spell.manaRestore);
        } else if (this.gameState.currentMode === 'upgrade') {
            // Apply upgrade
            this.applyUpgrade(spell);
        } else {
            this.applySpellEffect(spell);
        }

        // Add to learned spells (only in learning mode, not for mana restoration)
        if (this.gameState.currentMode === 'learn') {
            this.gameState.learnedSpells.add(spell.name);
        }

        // Show success feedback
        const timeBonus = Math.max(0, 100 - Math.floor((Date.now() - this.startTime) / 100));
        let feedbackText = '';

        if (this.gameState.currentMode === 'learn') {
            feedbackText = `New spell learned! (${this.wpm} WPM, ${timeBonus} speed bonus)`;
        } else if (this.gameState.currentMode === 'cast') {
            feedbackText = `Spell cast successfully! (${this.wpm} WPM, ${timeBonus} speed bonus)`;
        } else if (this.gameState.currentMode === 'mana') {
            feedbackText = `Mana restored! +${spell.manaRestore} (${this.wpm} WPM, ${timeBonus} speed bonus)`;
        } else if (this.gameState.currentMode === 'upgrade') {
            feedbackText = `Power upgraded! ${spell.effect} (${this.wpm} WPM, ${timeBonus} speed bonus)`;
        }

        this.typingFeedback.textContent = feedbackText;
        this.typingFeedback.className = 'typing-feedback correct';

        // Restore some mana over time
        setTimeout(() => {
            this.gameState.restoreMana(10);
        }, 2000);

        // Update spell book
        this.updateSpellBook();
        this.updateSpellCounter();

        // Get new spell after delay
        setTimeout(() => {
            this.newSpell();
        }, 1500);
    }

    applySpellEffect(spell) {
        // Apply spell power bonus to all effects
        const powerMultiplier = 1 + (this.gameState.spellPowerBonus / 100);

        switch (spell.category) {
            case 'healing':
                const healAmount = Math.floor(spell.power * powerMultiplier);
                this.gameState.heal(healAmount);
                if (this.gameState.spellPowerBonus > 0) {
                    this.gameState.showEffect(`Enhanced: ${spell.power} → ${healAmount}`, '#ffd700');
                }
                this.showSpellVisualEffect('healing', spell.name);
                break;
            case 'damage':
                let damageAmount = Math.floor(spell.power * powerMultiplier);

                // Apply Fortitudo buff (50% damage increase)
                if (this.gameState.playerFortitudo && Date.now() < this.gameState.playerFortitudoEndTime) {
                    const buffedDamage = Math.floor(damageAmount * 1.5);
                    this.gameState.showEffect(`Power buff: ${damageAmount} → ${buffedDamage}`, '#ef4444');
                    damageAmount = buffedDamage;
                }

                this.gameState.damageEnemy(damageAmount);
                if (this.gameState.spellPowerBonus > 0) {
                    this.gameState.showEffect(`Enhanced: ${spell.power} → ${Math.floor(spell.power * powerMultiplier)}`, '#ffd700');
                }
                this.showSpellVisualEffect('damage', spell.name);
                break;
            case 'shield':
                const shieldAmount = Math.floor(spell.power * powerMultiplier);
                this.gameState.addShield(shieldAmount);
                if (this.gameState.spellPowerBonus > 0) {
                    this.gameState.showEffect(`Enhanced: ${spell.power} → ${shieldAmount}`, '#ffd700');
                }
                this.showSpellVisualEffect('shield', spell.name);
                break;
            case 'buff':
                this.applyBuff(spell);
                this.showSpellVisualEffect('buff', spell.name);
                break;
            case 'debuff':
                this.applyDebuff(spell);
                this.showSpellVisualEffect('debuff', spell.name);
                break;
            case 'cleanse':
                this.cleanse(spell);
                this.showSpellVisualEffect('cleanse', spell.name);
                break;
            case 'technical':
                this.applyTechnical(spell);
                break;
            case 'puzzle':
                this.applyPuzzle(spell);
                this.showSpellVisualEffect('puzzle', spell.name);
                break;
        }
    }

    applyUpgrade(upgrade) {
        if (upgrade.upgradeType === 'maxMana') {
            this.gameState.maxMana += upgrade.upgradeValue;
            this.gameState.playerMana += upgrade.upgradeValue; // Also restore the new mana
            this.gameState.showEffect(`Max Mana +${upgrade.upgradeValue}!`, '#6366f1');
        } else if (upgrade.upgradeType === 'maxHealth') {
            this.gameState.maxHealth += upgrade.upgradeValue;
            this.gameState.playerHealth += upgrade.upgradeValue; // Also restore the new health
            this.gameState.showEffect(`Max Health +${upgrade.upgradeValue}!`, '#4ade80');
        } else if (upgrade.upgradeType === 'spellPower') {
            this.gameState.spellPowerBonus += upgrade.upgradeValue;
            this.gameState.upgradeCount++;
            this.gameState.showEffect(`Spell Power +${upgrade.upgradeValue}%!`, '#ffd700');
        }

        this.gameState.updateUI();
        this.updateUpgradeCounter();
    }

    damageEnemies(damage) {
        // This method is now replaced by gameState.damageEnemy()
        this.gameState.damageEnemy(damage);
    }

    applyBuff(spell) {
        const currentTime = Date.now();
        const duration = 30000; // 30 seconds for all buffs

        switch (spell.name) {
            case 'Fortitudo':
                this.gameState.playerFortitudo = true;
                this.gameState.playerFortitudoEndTime = currentTime + duration;
                this.gameState.showEffect('Damage increased by 50%!', '#ef4444');
                break;
            case 'Velocitas Venti':
                this.gameState.playerVelocitas = true;
                this.gameState.playerVelocitasEndTime = currentTime + duration;
                this.gameState.showEffect('Mana regeneration increased by 50%!', '#3b82f6');
                break;
            case 'Sapientia Arcana':
                this.gameState.playerSapientia = true;
                this.gameState.playerSapientiaEndTime = currentTime + duration;
                this.gameState.showEffect('Mana costs reduced by 30%!', '#9333ea');
                break;
        }

        // Force immediate update of buff display
        this.updatePlayerBuffDisplay();
    }

    applyDebuff(spell) {
        const currentTime = Date.now();
        const debuffDuration = 10000; // All debuffs last 10 seconds

        if (spell.name === 'Stupor Temporalis') {
            // Stun enemy
            this.gameState.enemyStunned = true;
            this.gameState.enemyStunEndTime = currentTime + debuffDuration;
            this.gameState.showEffect('Enemy stunned for 10 seconds!', '#a78bfa');

            // Clear stun after duration
            setTimeout(() => {
                this.gameState.enemyStunned = false;
                this.gameState.showEffect('Enemy recovers from stun', '#a78bfa');
            }, debuffDuration);
        } else if (spell.name === 'Venenum Mortale') {
            // Poison enemy
            this.gameState.enemyPoisoned = true;
            this.gameState.enemyPoisonEndTime = currentTime + debuffDuration;
            this.gameState.enemyPoisonDamage = spell.power;
            this.gameState.showEffect('Enemy poisoned for 10 seconds!', '#22c55e');

            // Apply poison damage over time
            const poisonInterval = setInterval(() => {
                if (this.gameState.enemyPoisoned && Date.now() < this.gameState.enemyPoisonEndTime) {
                    const damagePerTick = Math.floor(spell.power / 10); // 10 ticks over 10 seconds
                    this.gameState.damageEnemy(damagePerTick);
                    this.gameState.showEffect(`Poison: -${damagePerTick} HP`, '#22c55e');
                } else {
                    this.gameState.enemyPoisoned = false;
                    this.gameState.showEffect('Poison wears off', '#22c55e');
                    clearInterval(poisonInterval);
                }
            }, 1000); // Every second
        } else if (spell.name === 'Tarditas Hostis') {
            // Slow enemy - reduces attack frequency
            this.gameState.enemySlowed = true;
            this.gameState.enemySlowEndTime = currentTime + debuffDuration;
            this.gameState.showEffect('Enemy slowed for 10 seconds!', '#3b82f6');

            setTimeout(() => {
                this.gameState.enemySlowed = false;
                this.gameState.showEffect('Enemy speed returns to normal', '#3b82f6');
            }, debuffDuration);
        } else if (spell.name === 'Confusio Mentis') {
            // Confuse enemy - reduces spell accuracy/effectiveness
            this.gameState.enemyConfused = true;
            this.gameState.enemyConfusedEndTime = currentTime + debuffDuration;
            this.gameState.showEffect('Enemy confused for 10 seconds!', '#a78bfa');

            setTimeout(() => {
                this.gameState.enemyConfused = false;
                this.gameState.showEffect('Enemy clarity restored', '#a78bfa');
            }, debuffDuration);
        } else if (spell.name === 'Maledictio Umbrae') {
            // Weaken enemy - reduces damage output by 60%
            this.gameState.enemyWeakened = true;
            this.gameState.enemyWeakenEndTime = currentTime + debuffDuration;
            this.gameState.showEffect('Enemy weakened for 10 seconds!', '#fb923c');

            setTimeout(() => {
                this.gameState.enemyWeakened = false;
                this.gameState.showEffect('Enemy strength restored', '#fb923c');
            }, debuffDuration);
        } else if (spell.name === 'Concussio Cerebri') {
            // Concuss enemy - causes tunnel vision and reduced accuracy
            this.gameState.enemyConcussed = true;
            this.gameState.enemyConcussionEndTime = currentTime + spell.concussionDuration;
            this.gameState.showEffect('Enemy concussed! Tunnel vision for 15 seconds!', '#8b5cf6');

            // Apply tunnel vision effect to enemy
            this.applyEnemyTunnelVision();

            setTimeout(() => {
                this.gameState.enemyConcussed = false;
                this.removeEnemyTunnelVision();
                this.gameState.showEffect('Enemy vision cleared', '#8b5cf6');
            }, spell.concussionDuration);
        } else {
            this.gameState.showEffect(`Enemy debuffed!`, '#a78bfa');
        }
    }

    cleanse(spell) {
        this.gameState.showEffect('Cleansed!', '#34d399');
        if (spell.power > 50) {
            this.gameState.heal(spell.power - 50);
        }
    }

    applyTechnical(spell) {
        if (spell.name === 'Fractio Scuti' || spell.name === 'Penetratio Barrierae' || spell.name === 'Destructio Aegis') {
            // Shield breaking spells
            if (this.gameState.enemyShield > 0) {
                const shieldBroken = this.gameState.enemyShield;
                this.gameState.enemyShield = 0;
                this.gameState.showEffect(`Enemy shield destroyed! (${shieldBroken} shield removed)`, '#f59e0b');
                this.showSpellVisualEffect('shieldBreak');
            } else {
                this.gameState.showEffect('No enemy shield to break!', '#94a3b8');
            }
        } else if (spell.name === 'Interruptio Magica') {
            // Interrupt spell - reset enemy's current spell progress
            this.gameState.showEffect('🚫 Enemy spellcasting interrupted!', '#f59e0b');
            // Force enemy to wait longer before next spell
            this.gameState.enemyLastSpellTime = Date.now() + 3000; // Extra 3 second delay
            this.showSpellVisualEffect('interrupt');
        } else if (spell.name === 'Deflectio Temporalis') {
            // Parry spell - activate parry window
            const currentTime = Date.now();
            this.gameState.playerParrying = true;
            this.gameState.playerParryEndTime = currentTime + spell.parryDuration;
            this.gameState.showEffect('⚔️ PARRY ACTIVE! All attacks nullified for 5 seconds!', '#ffd700');

            // Visual indicator
            this.showParryEffect(spell.parryDuration);
            this.showSpellVisualEffect('parry');
        } else if (spell.name === 'Transmutatio Vitae') {
            // Convert health to mana
            if (this.gameState.playerHealth >= 50) {
                this.gameState.playerHealth -= 50;
                this.gameState.restoreMana(50);
                this.gameState.showEffect('Health converted to mana! -50 HP, +50 Mana', '#9333ea');
                this.showSpellVisualEffect('healthToMana');
            } else {
                this.gameState.showEffect('Not enough health to convert!', '#f87171');
            }
        } else if (spell.name === 'Inversio Potentiae') {
            // Convert mana to health
            if (this.gameState.playerMana >= 50) {
                this.gameState.useMana(50);
                this.gameState.heal(50);
                this.gameState.showEffect('Mana converted to health! -50 Mana, +50 HP', '#4ade80');
                this.showSpellVisualEffect('manaToHealth');
            } else {
                this.gameState.showEffect('Not enough mana to convert!', '#f87171');
            }
        } else if (spell.name === 'Libertas Magica') {
            // Next spell costs no mana but deals self-damage
            this.gameState.nextSpellFree = true;
            this.gameState.showEffect('Next spell is FREE but will hurt you!', '#ff6b35');
            this.showSpellVisualEffect('costShift');
        } else if (spell.name === 'Speculum Incantamenti') {
            // Mirror cast - copies enemy's next spell
            this.gameState.mirrorSpellActive = true;
            this.gameState.showEffect('🪞 Mirror active! Will copy enemy\'s next spell!', '#60a5fa');
            this.showSpellVisualEffect('mirror');
        } else if (spell.name === 'Omnia Aut Nihil') {
            // All or nothing - handled in typing logic
            this.gameState.showEffect('⚠️ ALL OR NOTHING! Perfect typing = 150 damage, any mistake = random spell!', '#ff0000');
            this.showSpellVisualEffect('allOrNothing');
        } else if (spell.name === 'Reactio Catenarum') {
            // Chain reaction - 5 second typing frenzy
            this.startChainReaction();
            this.showSpellVisualEffect('chainReaction');
        } else {
            // Dispel spells - remove enemy buffs
            this.gameState.showEffect('Enemy buffs dispelled!', '#f59e0b');
            this.showSpellVisualEffect('dispel');
        }
    }

    applyTunnelVision() {
        // Legacy method - redirect to enemy tunnel vision for backward compatibility
        this.applyEnemyTunnelVision();
    }

    removeTunnelVision() {
        // Legacy method - redirect to enemy tunnel vision removal for backward compatibility
        this.removeEnemyTunnelVision();
    }

    applyEnemyTunnelVision() {
        // Create a visual indicator that the enemy has tunnel vision
        // This doesn't impair the player's vision, just shows enemy status
        const indicator = document.createElement('div');
        indicator.id = 'enemyTunnelVisionIndicator';
        indicator.className = 'enemy-tunnel-vision-indicator';
        indicator.innerHTML = `
            <div class="enemy-vision-status">
                🤖 ENEMY HAS TUNNEL VISION
                <div class="vision-impaired-icon">👁️‍🗨️</div>
            </div>
        `;
        document.body.appendChild(indicator);
    }

    removeEnemyTunnelVision() {
        // Remove enemy tunnel vision indicator
        const indicator = document.getElementById('enemyTunnelVisionIndicator');
        if (indicator) {
            document.body.removeChild(indicator);
        }
    }

    applyPlayerTunnelVision() {
        // Create actual tunnel vision overlay that impairs player's vision
        const tunnelOverlay = document.createElement('div');
        tunnelOverlay.id = 'playerTunnelVisionOverlay';
        tunnelOverlay.className = 'tunnel-vision-overlay';
        tunnelOverlay.innerHTML = `
            <div class="tunnel-vision-effect">
                <div class="tunnel-hole"></div>
                <div class="concussion-text">YOU ARE CONCUSSED - TUNNEL VISION</div>
            </div>
        `;
        document.body.appendChild(tunnelOverlay);

        // Add screen distortion effects
        document.body.classList.add('concussion-effect');
    }

    removePlayerTunnelVision() {
        // Remove player tunnel vision overlay
        const tunnelOverlay = document.getElementById('playerTunnelVisionOverlay');
        if (tunnelOverlay) {
            document.body.removeChild(tunnelOverlay);
        }

        // Remove screen effects
        document.body.classList.remove('concussion-effect');
    }

    applyPuzzle(spell) {
        // Disable enemy spellcasting
        this.gameState.enemyCanCastSpells = false;
        this.gameState.showEffect(`🧩 ${spell.name}! Enemy must solve puzzle to continue!`, '#ec4899');

        // Start the appropriate puzzle
        this.startPuzzle(spell.puzzleType, spell.puzzleDuration, spell.power);
    }

    startPuzzle(puzzleType, duration, damage) {
        // Create puzzle overlay
        const overlay = document.createElement('div');
        overlay.className = 'puzzle-overlay';
        overlay.id = 'puzzleOverlay';

        let puzzleContent = '';
        let puzzleLogic = null;

        switch (puzzleType) {
            case 'wireConnect':
                puzzleContent = this.createWireConnectPuzzle();
                puzzleLogic = this.wireConnectLogic;
                break;
            case 'numberSequence':
                puzzleContent = this.createNumberSequencePuzzle();
                puzzleLogic = this.numberSequenceLogic;
                break;
            case 'memoryPattern':
                puzzleContent = this.createMemoryPatternPuzzle();
                puzzleLogic = this.memoryPatternLogic;
                break;
            case 'maze':
                puzzleContent = this.createMazePuzzle();
                puzzleLogic = this.mazeLogic;
                break;
            case 'mathQuiz':
                puzzleContent = this.createMathQuizPuzzle();
                puzzleLogic = this.mathQuizLogic;
                break;
            case 'letterSort':
                puzzleContent = this.createLetterSortPuzzle();
                puzzleLogic = this.letterSortLogic;
                break;
            case 'simonSays':
                puzzleContent = this.createSimonSaysPuzzle();
                puzzleLogic = this.simonSaysLogic;
                break;
            case 'slidingPuzzle':
                puzzleContent = this.createSlidingPuzzlePuzzle();
                puzzleLogic = this.slidingPuzzleLogic;
                break;
        }

        overlay.innerHTML = `
            <div class="puzzle-content">
                <h2>🤖 ENEMY LOCKED</h2>
                <p>Solving puzzle to continue...</p>
                <div class="puzzle-timer" id="puzzleTimer">${Math.ceil(duration / 1000)}</div>
                ${puzzleContent}
                <div class="puzzle-status">You can keep casting spells!</div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Start countdown timer
        let timeLeft = Math.ceil(duration / 1000);
        const timerInterval = setInterval(() => {
            timeLeft--;
            const timerElement = document.getElementById('puzzleTimer');
            if (timerElement) {
                timerElement.textContent = timeLeft;
            }
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
            }
        }, 1000);

        // Start puzzle logic
        if (puzzleLogic) {
            puzzleLogic.call(this, duration, damage);
        }

        // Auto-solve after duration (enemy "solves" it)
        setTimeout(() => {
            this.solvePuzzle(damage);
            clearInterval(timerInterval);
        }, duration);
    }

    createWireConnectPuzzle() {
        const colors = ['red', 'blue', 'green', 'yellow'];
        return `
            <div class="wire-puzzle">
                <h3>🔌 Wiring</h3>
                <div class="wire-connections">
                    ${colors.map(color => `<div class="wire-line ${color}"></div>`).join('')}
                </div>
            </div>
        `;
    }

    createNumberSequencePuzzle() {
        return `
            <div class="number-puzzle">
                <h3>🔢 Sequence</h3>
                <div class="sequence">2→4→8→16→?</div>
            </div>
        `;
    }

    createMemoryPatternPuzzle() {
        const symbols = ['🔥', '❄️', '⚡', '🌟'];
        return `
            <div class="memory-puzzle">
                <h3>🧠 Memory</h3>
                <div class="pattern-display">
                    ${symbols.map(symbol => `<span class="symbol">${symbol}</span>`).join('')}
                </div>
            </div>
        `;
    }

    createMazePuzzle() {
        return `
            <div class="maze-puzzle">
                <h3>🏃 Maze</h3>
                <div class="maze-display">
                    🤖█░░█<br>░█░█░<br>░░░█🚪
                </div>
            </div>
        `;
    }

    createMathQuizPuzzle() {
        return `
            <div class="math-puzzle">
                <h3>🧮 Math</h3>
                <div class="math-problems">
                    15+27=?<br>8×7=?<br>100-34=?
                </div>
            </div>
        `;
    }

    createLetterSortPuzzle() {
        return `
            <div class="letter-puzzle">
                <h3>🔤 Sort</h3>
                <div class="scrambled-letters">M I G A C</div>
            </div>
        `;
    }

    createSimonSaysPuzzle() {
        return `
            <div class="simon-puzzle">
                <h3>🎵 Simon</h3>
                <div class="simon-colors">🔴🔵🟢🟡</div>
            </div>
        `;
    }

    createSlidingPuzzlePuzzle() {
        return `
            <div class="sliding-puzzle">
                <h3>🧩 Sliding</h3>
                <div class="puzzle-grid-display">
                    1 2 3<br>4 5 6<br>7 8 ░
                </div>
            </div>
        `;
    }

    wireConnectLogic(duration, damage) {
        // Simulate enemy solving wire puzzle (harder puzzle = longer time)
        const solveTime = Math.random() * (duration * 0.8) + (duration * 0.2);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    numberSequenceLogic(duration, damage) {
        // Simulate enemy solving number sequence (medium difficulty)
        const solveTime = Math.random() * (duration * 0.7) + (duration * 0.3);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    memoryPatternLogic(duration, damage) {
        // Simulate enemy memorizing pattern (hardest puzzle)
        const solveTime = Math.random() * (duration * 0.9) + (duration * 0.1);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    mazeLogic(duration, damage) {
        // Simulate enemy navigating maze (medium-hard)
        const solveTime = Math.random() * (duration * 0.6) + (duration * 0.4);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    mathQuizLogic(duration, damage) {
        // Simulate enemy solving math problems (easiest)
        const solveTime = Math.random() * (duration * 0.5) + (duration * 0.5);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    letterSortLogic(duration, damage) {
        // Simulate enemy sorting letters (easy-medium)
        const solveTime = Math.random() * (duration * 0.4) + (duration * 0.6);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    simonSaysLogic(duration, damage) {
        // Simulate enemy playing Simon Says (hard)
        const solveTime = Math.random() * (duration * 0.8) + (duration * 0.2);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    slidingPuzzleLogic(duration, damage) {
        // Simulate enemy solving sliding puzzle (hardest)
        const solveTime = Math.random() * (duration * 0.9) + (duration * 0.1);
        setTimeout(() => {
            this.solvePuzzle(damage);
        }, solveTime);
    }

    solvePuzzle(damage) {
        // Remove puzzle overlay
        const overlay = document.getElementById('puzzleOverlay');
        if (overlay) {
            document.body.removeChild(overlay);
        }

        // Re-enable enemy spellcasting
        this.gameState.enemyCanCastSpells = true;

        // Enemy takes damage for being distracted
        this.gameState.damageEnemy(damage);
        this.gameState.showEffect(`🤖 Enemy solved puzzle but took ${damage} distraction damage!`, '#ec4899');
    }

    selectCategory(category) {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        this.updateSpellBook(category);
    }

    selectSpellByName(spellName) {
        const allSpells = getAllSpells();
        const spell = allSpells.find(s => s.name === spellName);
        if (spell && this.gameState.learnedSpells.has(spellName)) {
            // Switch to casting mode when selecting a learned spell
            this.switchMode('cast');

            this.gameState.currentSpell = spell;
            this.targetPhrase = spell.phrase;
            this.currentInput = '';
            this.correctChars = 0;
            this.startTime = null;
            this.updateSpellDisplay();
            this.spellInput.value = '';
            this.spellInput.focus();
            this.updateProgress();
        }
    }

    loadSpellBook() {
        this.updateSpellBook('all');
    }

    updateSpellBook(category = 'all') {
        const container = document.getElementById('learnedSpells');
        const spells = getSpellsByCategory(category);

        container.innerHTML = '';

        spells.forEach(spell => {
            const isLearned = this.gameState.learnedSpells.has(spell.name);
            const card = document.createElement('div');
            card.className = `spell-card ${spell.category}`;
            card.style.opacity = isLearned ? '1' : '0.3';

            card.innerHTML = `
                <div class="spell-card-name">${spell.name}</div>
                <div class="spell-card-phrase">${spell.phrase}</div>
                <div style="font-size: 0.8em; color: #aaa; margin-top: 5px;">
                    ${spell.effect} (${spell.manaCost} mana)
                </div>
            `;

            container.appendChild(card);
        });
    }

    startEnemySpawning() {
        // Enemy spell casting system - no more basic attacks
        setInterval(() => {
            if (this.gameState.gameStarted && this.gameState.playerHealth > 0 && this.gameState.enemyHealth > 0) {
                // Always try to cast a spell - no basic attacks anymore
                this.gameState.enemyCastSpell();
            }
        }, this.gameState.enemyAttackCooldown);
    }

    startManaRegeneration() {
        // Passive mana regeneration for both player and enemy
        setInterval(() => {
            if (this.gameState.gameStarted && this.gameState.playerHealth > 0) {
                // Player mana regeneration with speed buff
                let playerRegenRate = 4;
                if (this.gameState.playerVelocitas && Date.now() < this.gameState.playerVelocitasEndTime) {
                    playerRegenRate = 6; // 50% faster regen
                    document.getElementById('playerManaRegen').textContent = '+6/1.5s';
                } else if (this.gameState.playerSlowed && Date.now() < this.gameState.playerSlowEndTime) {
                    playerRegenRate = 2; // 50% slower regen
                    document.getElementById('playerManaRegen').textContent = '+2/1.5s';
                } else {
                    document.getElementById('playerManaRegen').textContent = '+4/1.5s';
                }
                this.gameState.restoreMana(playerRegenRate);

                // Enemy mana regeneration with speed/slow effects
                let enemyRegenRate = 4;
                if (this.gameState.enemySlowed && Date.now() < this.gameState.enemySlowEndTime) {
                    enemyRegenRate = 2; // 50% slower regen when slowed
                    document.getElementById('enemyManaRegen').textContent = '+2/1.5s';
                } else {
                    document.getElementById('enemyManaRegen').textContent = '+4/1.5s';
                }
                this.gameState.enemyRestoreMana(enemyRegenRate);
            }
        }, 1500);

        // Update enemy shield display periodically
        setInterval(() => {
            if (this.gameState.gameStarted) {
                this.updateEnemyShieldDisplay();
                this.updatePlayerShieldDisplay();
                this.updatePlayerDebuffDisplay();
                this.updatePlayerBuffDisplay();
                this.updateEnemyStatusDisplay();
            }
        }, 1000);
    }

    switchMode(mode) {
        this.gameState.currentMode = mode;

        // Update UI
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

        // Update mode title
        if (mode === 'learn') {
            this.modeTitle.textContent = 'Learning New Spell:';
        } else if (mode === 'cast') {
            this.modeTitle.textContent = 'Casting Known Spell:';
        } else if (mode === 'mana') {
            this.modeTitle.textContent = 'Restoring Mana:';
        } else if (mode === 'upgrade') {
            this.modeTitle.textContent = 'Upgrading Powers:';
        }

        // Get new spell based on mode
        this.newSpell();
    }

    trackKeyPress(e) {
        const currentTime = Date.now();

        // Track typing rhythm
        if (this.lastKeyTime > 0) {
            const timeBetweenKeys = currentTime - this.lastKeyTime;
            this.keyPresses.push(timeBetweenKeys);

            // Keep only last 10 key presses for analysis
            if (this.keyPresses.length > 10) {
                this.keyPresses.shift();
            }

            // Detect suspiciously fast or uniform typing
            if (this.keyPresses.length >= 5) {
                const avgTime = this.keyPresses.reduce((a, b) => a + b) / this.keyPresses.length;
                const variance = this.keyPresses.reduce((sum, time) => sum + Math.pow(time - avgTime, 2), 0) / this.keyPresses.length;

                // Flag if typing is too fast (< 50ms average) or too uniform (low variance)
                if (avgTime < 50 || (variance < 100 && avgTime < 100)) {
                    this.suspiciousActivity++;
                    if (this.suspiciousActivity > 3) {
                        this.handleCheatAttempt('suspicious_typing');
                    }
                }
            }
        }

        this.lastKeyTime = currentTime;
    }

    handleCheatAttempt(type) {
        this.cheatPenalty++;

        let message = '';
        switch (type) {
            case 'paste':
                message = 'Paste detected! True wizards type their spells!';
                break;
            case 'suspicious_typing':
                message = 'Suspicious typing pattern detected!';
                break;
        }

        // Show warning
        this.typingFeedback.textContent = message;
        this.typingFeedback.className = 'typing-feedback incorrect';

        // Apply penalties
        if (this.cheatPenalty >= 3) {
            this.gameState.takeDamage(20);
            this.typingFeedback.textContent = 'Cheating detected! The magic backfires! -20 HP';
        } else if (this.cheatPenalty >= 2) {
            this.gameState.useMana(10);
            this.typingFeedback.textContent = message + ' Mana drained!';
        }

        // Clear input and reset
        this.spellInput.value = '';
        this.currentInput = '';
        this.correctChars = 0;
        this.updateProgress();

        // Reset suspicious activity counter after penalty
        this.suspiciousActivity = 0;
    }

    updateSpellCounter() {
        const totalSpells = getAllSpells().length;
        const learnedCount = this.gameState.learnedSpells.size;
        this.spellCounter.textContent = `Spells Learned: ${learnedCount}/${totalSpells}`;
    }

    updateUpgradeCounter() {
        this.upgradeCounter.textContent = `Spell Power: +${this.gameState.spellPowerBonus}%`;
    }

    updateEnemyShieldDisplay() {
        if (this.gameState.enemyShield > 0) {
            this.enemyShieldDisplay.textContent = `🛡️ ${this.gameState.enemyShield}`;
            this.enemyShieldDisplay.style.display = 'inline-block';
        } else {
            this.enemyShieldDisplay.style.display = 'none';
        }
    }

    updatePlayerShieldDisplay() {
        if (this.gameState.shield > 0) {
            this.playerShieldDisplay.textContent = `🛡️ ${this.gameState.shield}`;
            this.playerShieldDisplay.style.display = 'inline-block';
        } else {
            this.playerShieldDisplay.style.display = 'none';
        }
    }

    updateEnemyStatusDisplay() {
        const currentTime = Date.now();

        // Update enemy debuffs
        this.enemyDebuffs.innerHTML = '';

        if (this.gameState.enemyStunned && currentTime < this.gameState.enemyStunEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyStunEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box stun';
            debuffBox.textContent = `STUN ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyPoisoned && currentTime < this.gameState.enemyPoisonEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyPoisonEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box poison';
            debuffBox.textContent = `POISON ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemySlowed && currentTime < this.gameState.enemySlowEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemySlowEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box slow';
            debuffBox.textContent = `SLOW ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyConfused && currentTime < this.gameState.enemyConfusedEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyConfusedEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box';
            debuffBox.textContent = `CONFUSED ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyWeakened && currentTime < this.gameState.enemyWeakenEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyWeakenEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box weaken';
            debuffBox.textContent = `WEAK ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        // Update enemy buffs (placeholder for future enemy buff system)
        this.enemyBuffs.innerHTML = '';
        // Enemy buffs could be added here in the future
    }

    showEnemySpellIndicator(spellName) {
        this.enemySpellIndicator.textContent = `🤖 ENEMY CASTING: ${spellName.toUpperCase()}!`;
        this.enemySpellIndicator.style.display = 'block';

        // Hide after 3 seconds
        setTimeout(() => {
            this.enemySpellIndicator.style.display = 'none';
        }, 3000);
    }

    invertKeyboardInput(input) {
        // Create a mapping for keyboard inversion (QWERTY layout)
        const keyMap = {
            'q': 'p', 'w': 'o', 'e': 'i', 'r': 'u', 't': 'y',
            'y': 't', 'u': 'r', 'i': 'e', 'o': 'w', 'p': 'q',
            'a': 'l', 's': 'k', 'd': 'j', 'f': 'h', 'g': 'g',
            'h': 'f', 'j': 'd', 'k': 's', 'l': 'a',
            'z': 'm', 'x': 'n', 'c': 'b', 'v': 'v', 'b': 'c',
            'n': 'x', 'm': 'z',
            ' ': ' ' // Keep spaces
        };

        return input.toLowerCase().split('').map(char => keyMap[char] || char).join('');
    }

    showDebuffOverlay(debuffType, duration) {
        const overlay = this.debuffOverlay;
        const icon = this.debuffIcon;
        const title = this.debuffTitle;
        const message = this.debuffMessage;
        const timer = this.debuffTimer;
        const progressFill = this.debuffProgressFill;

        // Configure overlay based on debuff type
        overlay.className = `debuff-overlay ${debuffType}`;

        if (debuffType === 'stun') {
            icon.textContent = '⚡';
            title.textContent = 'STUNNED!';
            message.textContent = 'You are paralyzed by magical energy!';
        } else if (debuffType === 'freeze') {
            icon.textContent = '❄️';
            title.textContent = 'FROZEN!';
            message.textContent = 'You are frozen solid and cannot move!';
        }

        // Show overlay
        overlay.style.display = 'flex';

        // Start countdown
        let timeLeft = Math.ceil(duration / 1000);
        timer.textContent = timeLeft;

        const countdownInterval = setInterval(() => {
            timeLeft--;
            timer.textContent = timeLeft;

            // Update progress bar
            const progress = (timeLeft / Math.ceil(duration / 1000)) * 100;
            progressFill.style.width = progress + '%';

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                overlay.style.display = 'none';
            }
        }, 1000);

        // Hide overlay after duration
        setTimeout(() => {
            overlay.style.display = 'none';
            clearInterval(countdownInterval);
        }, duration);
    }

    applyPlayerDebuff(debuffName, duration) {
        const currentTime = Date.now();

        switch (debuffName) {
            case 'Stupor Temporalis':
                this.gameState.playerStunned = true;
                this.gameState.playerStunEndTime = currentTime + duration;
                this.spellInput.disabled = true;
                this.spellInput.placeholder = "STUNNED - Cannot type!";

                // Show stun overlay
                this.showDebuffOverlay('stun', duration);

                // Re-enable input after stun ends
                setTimeout(() => {
                    this.spellInput.disabled = false;
                    this.spellInput.placeholder = "Type the Latin phrase...";
                }, duration);
                break;

            case 'Venenum Mortale':
                this.gameState.playerPoisoned = true;
                this.gameState.playerPoisonEndTime = currentTime + duration;
                // Apply poison damage over time
                const poisonInterval = setInterval(() => {
                    if (this.gameState.playerPoisoned && Date.now() < this.gameState.playerPoisonEndTime) {
                        const damagePerTick = 5; // 5 damage per second
                        this.gameState.takeDamage(damagePerTick);
                        this.gameState.showEffect(`Poison: -${damagePerTick} HP`, '#22c55e');
                    } else {
                        this.gameState.playerPoisoned = false;
                        clearInterval(poisonInterval);
                    }
                }, 1000);
                break;

            case 'Tarditas Hostis':
                this.gameState.playerSlowed = true;
                this.gameState.playerSlowEndTime = currentTime + duration;

                // Show freeze overlay for slow effect
                this.showDebuffOverlay('freeze', duration);
                break;

            case 'Confusio Mentis':
                this.gameState.playerConfused = true;
                this.gameState.playerConfusedEndTime = currentTime + duration;

                // Apply visual confusion effects
                this.spellInterface.classList.add('confused');
                document.body.classList.add('keyboard-inverted');
                this.spellInput.placeholder = "Confused - Keys are inverted!";

                // Remove effects after duration
                setTimeout(() => {
                    this.spellInterface.classList.remove('confused');
                    document.body.classList.remove('keyboard-inverted');
                    this.spellInput.placeholder = "Type the Latin phrase...";
                }, duration);
                break;

            case 'Maledictio Umbrae':
                this.gameState.playerWeakened = true;
                this.gameState.playerWeakenEndTime = currentTime + duration;
                break;

            case 'Concussio Cerebri':
                // When enemy casts concussion on player
                this.gameState.playerConcussed = true;
                this.gameState.playerConcussionEndTime = currentTime + duration;

                // Apply tunnel vision effect to player
                this.applyPlayerTunnelVision();
                this.gameState.showEffect('You are concussed! Tunnel vision!', '#8b5cf6');

                setTimeout(() => {
                    this.gameState.playerConcussed = false;
                    this.removePlayerTunnelVision();
                    this.gameState.showEffect('Your vision clears', '#8b5cf6');
                }, duration);
                break;
        }

        this.updatePlayerDebuffDisplay();
    }

    updatePlayerDebuffDisplay() {
        const currentTime = Date.now();
        this.playerDebuffs.innerHTML = '';

        // Check and display each debuff with countdown
        if (this.gameState.playerStunned && currentTime < this.gameState.playerStunEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerStunEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box stun';
            debuffBox.textContent = `STUN ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        } else if (this.gameState.playerStunned) {
            // Stun expired
            this.gameState.playerStunned = false;
            this.spellInput.disabled = false;
            this.spellInput.placeholder = "Type the Latin phrase...";
        }

        if (this.gameState.playerPoisoned && currentTime < this.gameState.playerPoisonEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerPoisonEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box poison';
            debuffBox.textContent = `POISON ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.playerSlowed && currentTime < this.gameState.playerSlowEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerSlowEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box slow';
            debuffBox.textContent = `SLOW ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.playerConfused && currentTime < this.gameState.playerConfusedEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerConfusedEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box';
            debuffBox.textContent = `CONFUSED ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.playerWeakened && currentTime < this.gameState.playerWeakenEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerWeakenEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box weaken';
            debuffBox.textContent = `WEAK ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.playerConcussed && currentTime < this.gameState.playerConcussionEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerConcussionEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'debuff-box concussion';
            debuffBox.textContent = `CONCUSSED ${timeLeft}s`;
            this.playerDebuffs.appendChild(debuffBox);
        }
    }

    showParryEffect(duration) {
        // Add visual parry indicator to spell interface
        this.spellInterface.classList.add('parrying');

        setTimeout(() => {
            this.spellInterface.classList.remove('parrying');
        }, duration);
    }

    showSpellVisualEffect(effectType, spellName) {
        const canvas = this.canvas;
        const container = canvas.parentElement;

        // Add screen shake for powerful spells
        if (['damage', 'shieldBreak', 'allOrNothing', 'chainReaction'].includes(effectType)) {
            this.addScreenShake();
        }

        // Create effect overlay
        const effect = document.createElement('div');
        effect.className = `spell-visual-effect ${effectType}`;
        effect.style.position = 'absolute';
        effect.style.top = '0';
        effect.style.left = '0';
        effect.style.width = '100%';
        effect.style.height = '100%';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '15';

        // Add spell name text for better identification
        if (spellName) {
            const spellText = document.createElement('div');
            spellText.textContent = spellName.toUpperCase();
            spellText.style.position = 'absolute';
            spellText.style.bottom = '20px';
            spellText.style.left = '50%';
            spellText.style.transform = 'translateX(-50%)';
            spellText.style.fontSize = '1.2em';
            spellText.style.fontWeight = 'bold';
            spellText.style.color = '#ffd700';
            spellText.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
            spellText.style.opacity = '0.9';
            effect.appendChild(spellText);
        }

        // Add effect-specific content and styling
        switch (effectType) {
            // === BASIC SPELL EFFECTS ===
            case 'healing':
                effect.innerHTML = '✨💚✨' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#4ade80';
                effect.style.animation = 'healingPulse 1.5s ease-out';
                break;
            case 'damage':
                effect.innerHTML = '💥🔥💥' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#f87171';
                effect.style.animation = 'damageExplosion 1.2s ease-out';
                break;
            case 'shield':
                effect.innerHTML = '🛡️✨🛡️' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#60a5fa';
                effect.style.animation = 'shieldRise 1.3s ease-out';
                break;
            case 'buff':
                effect.innerHTML = '⭐🌟⭐' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#fbbf24';
                effect.style.animation = 'buffGlow 1.4s ease-out';
                break;
            case 'debuff':
                effect.innerHTML = '💀☠️💀' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#a78bfa';
                effect.style.animation = 'debuffSwirl 1.3s ease-out';
                // Special case for concussion spell
                if (spellName && spellName.includes('Concussio')) {
                    effect.innerHTML = '🧠💥🌀' + (effect.innerHTML || '');
                    effect.style.color = '#8b5cf6';
                    effect.style.animation = 'concussionEffect 2s ease-out';
                }
                break;
            case 'cleanse':
                effect.innerHTML = '🌟💫🌟' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#34d399';
                effect.style.animation = 'cleanseSparkle 1.5s ease-out';
                break;

            // === TECHNICAL SPELL EFFECTS ===
            case 'shieldBreak':
                effect.innerHTML = '🛡️💥' + (effect.innerHTML || '');
                effect.style.fontSize = '4em';
                effect.style.color = '#f59e0b';
                effect.style.animation = 'shieldBreakEffect 1s ease-out';
                break;
            case 'interrupt':
                effect.innerHTML = '🚫⚡' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#dc2626';
                effect.style.animation = 'interruptEffect 0.8s ease-out';
                break;
            case 'parry':
                effect.innerHTML = '⚔️✨' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#ffd700';
                effect.style.animation = 'parryEffect 1.2s ease-out';
                break;
            case 'dispel':
                effect.innerHTML = '🌪️✨' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#f59e0b';
                effect.style.animation = 'dispelEffect 1s ease-out';
                break;

            // === ADVANCED SPELL EFFECTS ===
            case 'healthToMana':
                effect.innerHTML = '❤️➡️🔮' + (effect.innerHTML || '');
                effect.style.fontSize = '2.5em';
                effect.style.animation = 'transmutationEffect 1.5s ease-out';
                break;
            case 'manaToHealth':
                effect.innerHTML = '🔮➡️❤️' + (effect.innerHTML || '');
                effect.style.fontSize = '2.5em';
                effect.style.animation = 'transmutationEffect 1.5s ease-out';
                break;
            case 'costShift':
                effect.innerHTML = '💸⚠️' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#ff6b35';
                effect.style.animation = 'costShiftEffect 1s ease-out';
                break;
            case 'mirror':
                effect.innerHTML = '🪞✨' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#60a5fa';
                effect.style.animation = 'mirrorEffect 1.5s ease-out';
                break;
            case 'allOrNothing':
                effect.innerHTML = '⚠️💀⚠️' + (effect.innerHTML || '');
                effect.style.fontSize = '2.5em';
                effect.style.color = '#ff0000';
                effect.style.animation = 'allOrNothingEffect 2s ease-out';
                break;
            case 'chainReaction':
                effect.innerHTML = '⚡🔗⚡' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#8b5cf6';
                effect.style.animation = 'chainReactionEffect 1s ease-out';
                break;

            // === PUZZLE SPELL EFFECTS ===
            case 'puzzle':
                effect.innerHTML = '🧩🔒🧩' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#ec4899';
                effect.style.animation = 'puzzleLock 1.5s ease-out';
                break;

            // === DEFAULT EFFECT ===
            default:
                effect.innerHTML = '✨⚡✨' + (effect.innerHTML || '');
                effect.style.fontSize = '3em';
                effect.style.color = '#ffd700';
                effect.style.animation = 'spellCast 1s ease-out';
                break;
        }

        // Center the effect
        effect.style.display = 'flex';
        effect.style.alignItems = 'center';
        effect.style.justifyContent = 'center';
        effect.style.flexDirection = 'column';

        container.appendChild(effect);

        // Remove effect after animation
        setTimeout(() => {
            if (effect.parentElement) {
                effect.parentElement.removeChild(effect);
            }
        }, 2500);
    }

    addScreenShake() {
        const gameContainer = document.querySelector('.game-container');
        gameContainer.style.animation = 'screenShake 0.5s ease-in-out';

        setTimeout(() => {
            gameContainer.style.animation = '';
        }, 500);
    }

    startChainReaction() {
        this.gameState.chainReactionActive = true;
        this.gameState.chainReactionEndTime = Date.now() + 5000;

        // Create chain reaction overlay
        const overlay = document.createElement('div');
        overlay.className = 'chain-reaction-overlay';
        overlay.innerHTML = `
            <div class="chain-reaction-content">
                <h2>⚡ CHAIN REACTION! ⚡</h2>
                <p>Type as many letters as possible!</p>
                <div class="chain-timer" id="chainTimer">5</div>
                <input type="text" id="chainInput" placeholder="Type rapidly!" autocomplete="off">
                <div class="chain-score">Score: <span id="chainScore">0</span> letters</div>
            </div>
        `;

        document.body.appendChild(overlay);

        const chainInput = document.getElementById('chainInput');
        const chainScore = document.getElementById('chainScore');
        const chainTimer = document.getElementById('chainTimer');
        let score = 0;
        let timeLeft = 5;

        chainInput.focus();

        // Count letters typed
        chainInput.addEventListener('input', (e) => {
            score = e.target.value.length;
            chainScore.textContent = score;
        });

        // Countdown timer
        const timerInterval = setInterval(() => {
            timeLeft--;
            chainTimer.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);

                // Calculate damage - 1 damage per letter
                const damage = score * 1;
                this.gameState.damageEnemy(damage);
                this.gameState.showEffect(`Chain Reaction: ${score} letters = ${damage} damage!`, '#8b5cf6');

                // Remove overlay
                document.body.removeChild(overlay);
                this.gameState.chainReactionActive = false;
            }
        }, 1000);
    }

    updatePlayerBuffDisplay() {
        const currentTime = Date.now();
        this.playerBuffs.innerHTML = '';

        // Check and display parry status
        if (this.gameState.playerParrying && currentTime < this.gameState.playerParryEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerParryEndTime - currentTime) / 1000);
            const parryBox = document.createElement('div');
            parryBox.className = 'buff-box parry';
            parryBox.textContent = `⚔️ PARRY ${timeLeft}s`;
            this.playerBuffs.appendChild(parryBox);
        } else if (this.gameState.playerParrying) {
            this.gameState.playerParrying = false;
            this.gameState.showEffect('Parry window expired', '#ffd700');
        }

        // Check and display each buff with countdown
        if (this.gameState.playerFortitudo && currentTime < this.gameState.playerFortitudoEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerFortitudoEndTime - currentTime) / 1000);
            const buffBox = document.createElement('div');
            buffBox.className = 'buff-box fortitudo';
            buffBox.textContent = `POWER ${timeLeft}s`;
            this.playerBuffs.appendChild(buffBox);
        } else if (this.gameState.playerFortitudo) {
            this.gameState.playerFortitudo = false;
            this.gameState.showEffect('Power buff expired', '#ef4444');
        }

        if (this.gameState.playerVelocitas && currentTime < this.gameState.playerVelocitasEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerVelocitasEndTime - currentTime) / 1000);
            const buffBox = document.createElement('div');
            buffBox.className = 'buff-box velocitas';
            buffBox.textContent = `SPEED ${timeLeft}s`;
            this.playerBuffs.appendChild(buffBox);
        } else if (this.gameState.playerVelocitas) {
            this.gameState.playerVelocitas = false;
            this.gameState.showEffect('Speed buff expired', '#3b82f6');
        }

        if (this.gameState.playerSapientia && currentTime < this.gameState.playerSapientiaEndTime) {
            const timeLeft = Math.ceil((this.gameState.playerSapientiaEndTime - currentTime) / 1000);
            const buffBox = document.createElement('div');
            buffBox.className = 'buff-box sapientia';
            buffBox.textContent = `WISDOM ${timeLeft}s`;
            this.playerBuffs.appendChild(buffBox);
        } else if (this.gameState.playerSapientia) {
            this.gameState.playerSapientia = false;
            this.gameState.showEffect('Wisdom buff expired', '#9333ea');
        }
    }

    updatePlayerShieldDisplay() {
        if (this.gameState.shield > 0) {
            this.playerShieldDisplay.textContent = `🛡️ ${this.gameState.shield}`;
            this.playerShieldDisplay.style.display = 'inline-block';
        } else {
            this.playerShieldDisplay.style.display = 'none';
        }
    }

    updateEnemyStatusDisplay() {
        const currentTime = Date.now();

        // Update enemy debuffs
        this.enemyDebuffs.innerHTML = '';

        if (this.gameState.enemyStunned && currentTime < this.gameState.enemyStunEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyStunEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box stun';
            debuffBox.textContent = `STUN ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyPoisoned && currentTime < this.gameState.enemyPoisonEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyPoisonEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box poison';
            debuffBox.textContent = `POISON ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemySlowed && currentTime < this.gameState.enemySlowEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemySlowEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box slow';
            debuffBox.textContent = `SLOW ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyConfused && currentTime < this.gameState.enemyConfusedEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyConfusedEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box';
            debuffBox.textContent = `CONFUSED ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        if (this.gameState.enemyWeakened && currentTime < this.gameState.enemyWeakenEndTime) {
            const timeLeft = Math.ceil((this.gameState.enemyWeakenEndTime - currentTime) / 1000);
            const debuffBox = document.createElement('div');
            debuffBox.className = 'enemy-debuff-box weaken';
            debuffBox.textContent = `WEAK ${timeLeft}s`;
            this.enemyDebuffs.appendChild(debuffBox);
        }

        // Update enemy buffs (placeholder for future enemy buff system)
        this.enemyBuffs.innerHTML = '';
        // Enemy buffs could be added here in the future
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new TypingGame();
});