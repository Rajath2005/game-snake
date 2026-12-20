import { describe, expect, it } from 'vitest';

import {
  ALL_SKINS,
  BIOMES,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_QUESTS,
  INITIAL_SAVE_STATE,
  INITIAL_SETTINGS,
  INITIAL_TALENTS,
} from '../types';

describe('BIOMES', () => {
  it('has 5 entries', () => {
    expect(BIOMES).toHaveLength(5);
  });

  it('all have valid unlockedAtSouls values', () => {
    for (const biome of BIOMES) {
      expect(Number.isFinite(biome.unlockedAtSouls)).toBe(true);
      expect(biome.unlockedAtSouls).toBeGreaterThanOrEqual(0);
    }
  });

  it('includes a starting biome unlocked at 0 souls', () => {
    expect(BIOMES.some((biome) => biome.unlockedAtSouls === 0)).toBe(true);
  });

  it('has unique biome types', () => {
    const types = BIOMES.map((biome) => biome.type);
    expect(new Set(types).size).toBe(BIOMES.length);
  });

  it('all have populated display fields', () => {
    for (const biome of BIOMES) {
      expect(biome.name.length).toBeGreaterThan(0);
      expect(biome.description.length).toBeGreaterThan(0);
      expect(biome.bgColor.length).toBeGreaterThan(0);
      expect(biome.accentColor.length).toBeGreaterThan(0);
      expect(biome.ambientParticles.length).toBeGreaterThan(0);
      expect(biome.terrainFeatures.length).toBeGreaterThan(0);
    }
  });
});

describe('INITIAL_TALENTS', () => {
  it('all have maxLevel > 0', () => {
    for (const talent of INITIAL_TALENTS) {
      expect(talent.maxLevel).toBeGreaterThan(0);
    }
  });

  it('all have baseCost > 0', () => {
    for (const talent of INITIAL_TALENTS) {
      expect(talent.baseCost).toBeGreaterThan(0);
    }
  });

  it('all have a positive cost multiplier', () => {
    for (const talent of INITIAL_TALENTS) {
      expect(talent.costMultiplier).toBeGreaterThan(0);
    }
  });

  it('all start at level 0', () => {
    for (const talent of INITIAL_TALENTS) {
      expect(talent.level).toBe(0);
    }
  });

  it('has unique ids and populated display fields', () => {
    const ids = INITIAL_TALENTS.map((talent) => talent.id);
    expect(new Set(ids).size).toBe(INITIAL_TALENTS.length);
    for (const talent of INITIAL_TALENTS) {
      expect(talent.name.length).toBeGreaterThan(0);
      expect(talent.description.length).toBeGreaterThan(0);
      expect(talent.icon.length).toBeGreaterThan(0);
    }
  });
});

describe('INITIAL_SAVE_STATE', () => {
  it('has correct starting currencies', () => {
    expect(INITIAL_SAVE_STATE.gold).toBe(450);
    expect(INITIAL_SAVE_STATE.souls).toBe(120);
    expect(INITIAL_SAVE_STATE.crystals).toBe(45);
  });

  it('has correct default scores', () => {
    expect(INITIAL_SAVE_STATE.highScore).toBe(142000);
    expect(INITIAL_SAVE_STATE.currentScore).toBe(0);
  });

  it('equips and owns the default skin', () => {
    expect(INITIAL_SAVE_STATE.equippedSkin).toBe('sovereign_obsidian');
    expect(INITIAL_SAVE_STATE.ownedSkins).toEqual(['sovereign_obsidian']);
  });

  it('starts with empty collection and progression records', () => {
    expect(INITIAL_SAVE_STATE.completedAchievements).toEqual([]);
    expect(INITIAL_SAVE_STATE.skillsUnlocked).toEqual({});
    expect(INITIAL_SAVE_STATE.ownedRelics).toEqual([]);
    expect(INITIAL_SAVE_STATE.equippedRelics).toEqual([]);
    expect(INITIAL_SAVE_STATE.ownedArtifacts).toEqual([]);
    expect(INITIAL_SAVE_STATE.equippedArtifact).toBeNull();
    expect(INITIAL_SAVE_STATE.claimedDailyRewards).toEqual([]);
    expect(INITIAL_SAVE_STATE.hatchedDragons).toEqual([]);
    expect(INITIAL_SAVE_STATE.biomeMastery).toEqual({});
  });

  it('has correct progression defaults', () => {
    expect(INITIAL_SAVE_STATE.skillPoints).toBe(5);
    expect(INITIAL_SAVE_STATE.prestigeCount).toBe(0);
    expect(INITIAL_SAVE_STATE.prestigeMultiplier).toBe(1);
    expect(INITIAL_SAVE_STATE.difficultyLevel).toBe('NORMAL');
    expect(INITIAL_SAVE_STATE.dailyChallengeClaimed).toBe(false);
  });

  it('has correct player level and account defaults', () => {
    expect(INITIAL_SAVE_STATE.playerXp).toBe(0);
    expect(INITIAL_SAVE_STATE.playerLevel).toBe(1);
    expect(INITIAL_SAVE_STATE.selectedTitle).toBe('novice');
    expect(INITIAL_SAVE_STATE.ownedTitles).toEqual(['novice']);
    expect(INITIAL_SAVE_STATE.selectedFrame).toBe('none');
    expect(INITIAL_SAVE_STATE.ownedFrames).toEqual(['none']);
    expect(INITIAL_SAVE_STATE.selectedBadge).toBe('first_step');
    expect(INITIAL_SAVE_STATE.ownedBadges).toEqual(['first_step']);
    expect(INITIAL_SAVE_STATE.dragonEggs).toBe(1);
  });

  it('initializes every talent to level 0', () => {
    expect(INITIAL_SAVE_STATE.talents).toEqual({
      max_health: 0,
      speed: 0,
      magnet: 0,
      soul_multiplier: 0,
      ability_cooldown: 0,
    });
  });

  it('uses the shared quest and settings defaults', () => {
    expect(INITIAL_SAVE_STATE.quests).toBe(DEFAULT_QUESTS);
    expect(INITIAL_SAVE_STATE.settings).toBe(INITIAL_SETTINGS);
  });

  it('sets lastLoginDate to a valid ISO timestamp', () => {
    expect(Number.isNaN(Date.parse(INITIAL_SAVE_STATE.lastLoginDate))).toBe(false);
  });
});

describe('ALL_SKINS', () => {
  it('has at least one skin with cost === 0 (the default)', () => {
    expect(ALL_SKINS.some((skin) => skin.cost === 0)).toBe(true);
  });

  it('has exactly one free skin, and it is unlocked', () => {
    const freeSkins = ALL_SKINS.filter((skin) => skin.cost === 0);
    expect(freeSkins).toHaveLength(1);
    expect(freeSkins[0].id).toBe('sovereign_obsidian');
    expect(freeSkins[0].unlocked).toBe(true);
  });

  it('has unique ids and non-negative costs', () => {
    const ids = ALL_SKINS.map((skin) => skin.id);
    expect(new Set(ids).size).toBe(ALL_SKINS.length);
    for (const skin of ALL_SKINS) {
      expect(skin.cost).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('default static data', () => {
  it('has three starter quests that are incomplete and unclaimed', () => {
    expect(DEFAULT_QUESTS).toHaveLength(3);
    for (const quest of DEFAULT_QUESTS) {
      expect(quest.current).toBe(0);
      expect(quest.target).toBeGreaterThan(0);
      expect(quest.completed).toBe(false);
      expect(quest.claimed).toBe(false);
    }
  });

  it('has four achievements that are incomplete with no unlock time', () => {
    expect(DEFAULT_ACHIEVEMENTS).toHaveLength(4);
    for (const achievement of DEFAULT_ACHIEVEMENTS) {
      expect(achievement.completed).toBe(false);
      expect(achievement.unlockedAt).toBeNull();
    }
  });

  it('has sensible default settings', () => {
    expect(INITIAL_SETTINGS.masterVolume).toBe(100);
    expect(INITIAL_SETTINGS.musicVolume).toBe(75);
    expect(INITIAL_SETTINGS.sfxVolume).toBe(90);
    expect(INITIAL_SETTINGS.language).toBe('EN');
  });
});
