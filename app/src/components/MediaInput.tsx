import { useRef, useState } from 'react';
import { fileToDataUrl } from '../api';

/** 拍照／選照片與錄音，回傳 data URL 陣列 */
export default function MediaInput({ media, onChange }: { media: string[]; onChange: (m: string[]) => void }) {
  const [recording, setRecording] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);

  async function addPhotos(files: FileList | null) {
    if (!files) return;
    const urls = await Promise.all(Array.from(files).map(fileToDataUrl));
    onChange([...media, ...urls]);
  }

  async function toggleRecord() {
    if (recording) {
      recorder.current?.stop();
      return;
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setRecording(false);
      const blob = new Blob(chunks, { type: rec.mimeType.split(';')[0] || 'audio/webm' });
      onChange([...media, await fileToDataUrl(blob)]);
    };
    rec.start();
    recorder.current = rec;
    setRecording(true);
  }

  return (
    <div className="media">
      <div className="row">
        <label className="btn secondary">
          📷 照片
          <input type="file" accept="image/*" capture="environment" multiple hidden onChange={(e) => addPhotos(e.target.files)} />
        </label>
        <button type="button" className={`btn secondary ${recording ? 'rec' : ''}`} onClick={toggleRecord}>
          {recording ? '■ 停止錄音' : '🎙 錄音'}
        </button>
      </div>
      {media.length > 0 && (
        <div className="thumbs">
          {media.map((m, i) => (
            <div key={i} className="thumb">
              {m.startsWith('data:image') ? <img src={m} alt="" /> : <audio controls src={m} />}
              <button type="button" onClick={() => onChange(media.filter((_, j) => j !== i))}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
