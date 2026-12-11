import React, { useState } from 'react';
import { PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/audio';
import { DEFAULT_PROFILE, saveProfile } from '../utils/storage';
import { ArrowLeft, Volume2, Music, Smartphone, RotateCcw } from 'lucide-react';

interface SettingsModalProps {
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
  onBack: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [sfxVol, setSfxVol] = useState<number>(profile.settings.soundVolume);
  const [musicVol, setMusicVol] = useState<number>(profile.settings.musicVolume);
  const [haptics, setHaptics] = useState<boolean>(profile.settings.hapticsEnabled);
  const [mobileFrame, setMobileFrame] = useState<boolean>(profile.settings.mobileFrameView);
  const [showConfirmReset, setShowConfirmReset] = useState<boolean>(false);

  const handleSfxChange = (val: number) => {
    setSfxVol(val);
    soundEngine.setVolumes(val, musicVol);
    soundEngine.playTap();
    const updated = {
      ...profile,
      settings: { ...profile.settings, soundVolume: val },
    };
    onUpdateProfile(updated);
  };

  const handleMusicChange = (val: number) => {
    setMusicVol(val);
    soundEngine.setVolumes(sfxVol, val);
    const updated = {
      ...profile,
      settings: { ...profile.settings, musicVolume: val },
    };
    onUpdateProfile(updated);
  };

  const handleHapticsToggle = () => {
    const next = !haptics;
    setHaptics(next);
    if (next) soundEngine.triggerHaptic(30);
    soundEngine.playTap();
    const updated = {
      ...profile,
      settings: { ...profile.settings, hapticsEnabled: next },
    };
    onUpdateProfile(updated);
  };

  const handleMobileFrameToggle = () => {
    const next = !mobileFrame;
    setMobileFrame(next);
    soundEngine.playTap();
    const updated = {
      ...profile,
      settings: { ...profile.settings, mobileFrameView: next },
    };
    onUpdateProfile(updated);
  };

  const handleResetData = () => {
    soundEngine.playTap();
    saveProfile(DEFAULT_PROFILE);
    onUpdateProfile(DEFAULT_PROFILE);
    setShowConfirmReset(false);
  };

  return (
    <div className="relative w-full h-full flex flex-col p-4 bg-gradient-to-b from-stone-950 via-slate-950 to-stone-950 text-white select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4 pt-2">
        <button
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          className="p-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-black text-white">Game Settings</h2>
          <p className="text-xs text-amber-400 font-bold">Audio, Vibration & Display</p>
        </div>
      </div>

      {/* Settings list */}
      <div className="flex-1 space-y-4 pb-6">
        {/* SFX Volume */}
        <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-900/30">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-sm text-white flex items-center space-x-2">
              <Volume2 size={16} className="text-amber-400" />
              <span>Sound Effects</span>
            </span>
            <span className="text-xs font-black text-amber-400">
              {Math.round(sfxVol * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={sfxVol}
            onChange={(e) => handleSfxChange(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Music Volume */}
        <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-900/30">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-sm text-white flex items-center space-x-2">
              <Music size={16} className="text-amber-400" />
              <span>Background Music</span>
            </span>
            <span className="text-xs font-black text-amber-400">
              {Math.round(musicVol * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={musicVol}
            onChange={(e) => handleMusicChange(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Haptics */}
        <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-900/30 flex items-center justify-between">
          <div>
            <span className="font-bold text-sm text-white block">
              Haptic Vibration
            </span>
            <span className="text-xs text-stone-400">
              Tactile feedback on drops and clears
            </span>
          </div>
          <button
            onClick={handleHapticsToggle}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              haptics ? 'bg-amber-500' : 'bg-stone-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                haptics ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Mobile Phone Frame Simulator */}
        <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-900/30 flex items-center justify-between">
          <div>
            <span className="font-bold text-sm text-white flex items-center space-x-1.5">
              <Smartphone size={16} className="text-amber-400" />
              <span>Mobile Phone Bezel</span>
            </span>
            <span className="text-xs text-stone-400">
              Simulate native Android portrait frame
            </span>
          </div>
          <button
            onClick={handleMobileFrameToggle}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              mobileFrame ? 'bg-amber-500' : 'bg-stone-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                mobileFrame ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Reset Game Data */}
        <div className="pt-4 border-t border-stone-800">
          {!showConfirmReset ? (
            <button
              onClick={() => setShowConfirmReset(true)}
              className="w-full py-3 rounded-xl bg-stone-900 hover:bg-red-950/60 border border-stone-800 hover:border-red-600/50 text-stone-400 hover:text-red-400 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset Game Progress</span>
            </button>
          ) : (
            <div className="p-3 rounded-2xl bg-red-950/60 border border-red-600/50 text-center space-y-2">
              <p className="text-xs text-red-200 font-bold">
                Are you sure? All stars, coins, and cookbook entries will be cleared.
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowConfirmReset(false)}
                  className="flex-1 py-1.5 rounded-xl bg-stone-800 text-xs font-bold text-stone-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetData}
                  className="flex-1 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-black text-white"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
