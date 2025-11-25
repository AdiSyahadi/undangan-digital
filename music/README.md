# Background Music - Kahitna "Cantik"

## 🎵 Selected Song
**Title**: Cantik  
**Artist**: Kahitna  
**Genre**: Pop Indonesia  
**Perfect for**: Elegant 40th birthday celebration

## Instructions

### Option 1: Local Audio File (Recommended)
Place your audio files in this folder:

- **background.mp3** - Primary audio file (MP3 format)
- **background.ogg** - Fallback audio file (OGG format for older browsers)

### Option 2: YouTube Link
If you prefer streaming, you can use YouTube audio embed (requires internet connection).

## How to Get Kahitna "Cantik" MP3

### Method 1: Purchase (Legal & Recommended)
1. **Spotify**: Download offline if you have Premium
2. **iTunes/Apple Music**: Purchase and download
3. **Amazon Music**: Buy digital album
4. **Joox/Langit Musik**: Indonesian music streaming

### Method 2: YouTube to MP3 (Personal Use Only)
⚠️ **For personal/private event use only**

1. Find official Kahitna "Cantik" on YouTube
2. Use online converter (legal for personal use):
   - https://ytmp3.cc
   - https://y2mate.com
   - https://320ytmp3.com
3. Download as MP3 (320kbps or 128kbps)
4. Rename to `background.mp3`
5. Place in `/music/` folder

### Method 3: Convert from CD/Digital Purchase
If you own the album:
```bash
ffmpeg -i "Kahitna - Cantik.wav" -b:a 128k background.mp3
```

## Recommended Audio Settings

- **Format**: MP3
- **Bitrate**: 128kbps (good quality, small file size)
- **Volume**: Normalized to -3dB to prevent sudden loud playback
- **File Size**: ~3-4MB (for 3-minute song)
- **Sample Rate**: 44.1kHz

## Copyright & Legal

⚠️ **Important**: 
- **Private Events**: Using copyrighted music for personal birthday invitations is generally acceptable
- **Public/Commercial**: Requires proper licensing
- **Kahitna "Cantik"**: Copyright by Musica Studio's & Kahitna
- **Recommendation**: Purchase song legally to support the artist

### Legal Options:
1. ✅ Buy from iTunes/Spotify/Joox
2. ✅ Use for private event invitation (non-commercial)
3. ❌ Don't redistribute or use commercially without license

## How to Convert & Optimize

### Create OGG from MP3 (for browser compatibility):
```bash
ffmpeg -i background.mp3 -c:a libvorbis -q:a 4 background.ogg
```

### Normalize Volume (prevent loud playback):
```bash
ffmpeg -i "Kahitna - Cantik.mp3" -af "volume=-3dB" background.mp3
```

### Reduce File Size (if too large):
```bash
ffmpeg -i background.mp3 -b:a 96k -ar 44100 background-optimized.mp3
```

## Testing

After adding music files:
1. Open invitation in browser
2. Click the golden music button (bottom-right)
3. Music should play/pause on toggle
4. Check console for any errors
