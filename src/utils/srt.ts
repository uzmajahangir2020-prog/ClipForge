import JSZip from 'jszip';
import { Clip, WordCaption } from '../types';

export function formatTimeSrt(sec: number): string {
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = Math.floor(sec % 60);
  const millis = Math.floor((sec % 1) * 1000);

  const pad = (num: number, size = 2) => String(num).padStart(size, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)},${pad(millis, 3)}`;
}

export function generateSrtContent(words: WordCaption[]): string {
  if (!words || words.length === 0) return '1\n00:00:00,000 --> 00:00:05,000\n[No Subtitles]\n';

  const chunkSize = 4;
  const blocks: string[] = [];
  let blockIdx = 1;

  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize);
    const startStr = formatTimeSrt(chunk[0].start);
    const endStr = formatTimeSrt(chunk[chunk.length - 1].end);
    const text = chunk.map(w => w.word).join(' ');

    blocks.push(`${blockIdx}\n${startStr} --> ${endStr}\n${text}\n`);
    blockIdx++;
  }

  return blocks.join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadSingleMp4(filename: string, videoUrl: string) {
  try {
    const res = await fetch(videoUrl);
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }
  } catch (e) {
    console.error('Failed fetching video blob for download:', e);
  }
  const a = document.createElement('a');
  a.href = videoUrl;
  a.download = filename;
  a.target = '_blank';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export async function downloadAllClipsZip(projectName: string, clips: Clip[]) {
  const zip = new JSZip();
  const folderName = projectName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'clipforge_clips';
  const folder = zip.folder(folderName);

  if (!folder) return;

  // Fetch all clip video files asynchronously (excluding .srt files per request)
  await Promise.all(
    clips.map(async (clip, idx) => {
      const safeTitle = clip.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      
      // Fetch actual MP4 video binary and add to ZIP
      try {
        const res = await fetch(clip.videoUrl);
        if (res.ok) {
          const blob = await res.blob();
          folder.file(`clip_${idx + 1}_${safeTitle}.mp4`, blob);
        }
      } catch (err) {
        console.error(`Failed to fetch video clip ${clip.id} for zip:`, err);
      }
    })
  );

  // Generate and trigger ZIP download
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${folderName}_clips_bundle.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
