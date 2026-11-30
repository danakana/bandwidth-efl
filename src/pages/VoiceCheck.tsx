import { AuthLayout } from "../app/AuthLayout";
import { LISTENING_BASE } from "../lib/placementApi";
import { sayFile } from "../lib/sayFile";

/**
 * Teacher review page: samples of every kind of recorded audio, playable without a student account.
 * Open at #voice-check.
 */
const SAMPLES: { group: string; items: { label: string; text: string; file?: string }[] }[] = [
  {
    group: "Beginner listening",
    items: [
      { label: "Pre-A1 practice", file: "p/pa1g-01-notice.mp3", text: "Hello! I am Lucy. I am eleven. This is Tom. He is my brother…" },
      { label: "A1 practice", file: "p/a1c-01-notice.mp3", text: "Welcome to the sports club! What's your name? Daniel Soto…" },
      { label: "Beginner check-up", file: "p/pa1mid-l1.mp3", text: "Hello! I am Rosa. I am ten. I have a dog. His name is Coco…" },
    ],
  },
  {
    group: "Exam listening",
    items: [
      { label: "IELTS", file: "p/iel-s1-01.mp3", text: "Good morning, Riverside Summer Science Camp. How can I help you?" },
      { label: "TOEFL", file: "p/tfl-cr-1.mp3", text: "Do you know where the library is?" },
      { label: "Aptis", file: "p/apl-1-1.mp3", text: "Hi, this is Marta from the dentist's. Your appointment has moved…" },
    ],
  },
  {
    group: "Speaking test examiners",
    items: [
      { label: "IELTS examiner", text: "Do you live in a house or an apartment?" },
      { label: "Aptis examiner", text: "Please tell me about your family." },
      { label: "TOEFL examiner", text: "Welcome to the university library." },
    ],
  },
  {
    group: "Word Lab",
    items: [
      { label: "Pre-A1 word", text: "elephant" },
      { label: "B1 word", text: "accommodation" },
      { label: "C1 phrase", text: "a double-edged sword" },
    ],
  },
  {
    group: "Pronunciation Racer",
    items: [
      { label: "A1 sentence", text: "Can I go to the bathroom, please?" },
      { label: "B2 sentence", text: "This time tomorrow, I'll be flying to Cartagena." },
    ],
  },
];

export function VoiceCheck() {
  return (
    <AuthLayout
      title="Voice check"
      intro={<p>Samples of the new ElevenLabs recordings in each part of the app. Press play on each one.</p>}
    >
      {SAMPLES.map((g) => (
        <section key={g.group}>
          <h2 className="vp-title">{g.group}</h2>
          <ol className="vp-list">
            {g.items.map((s) => (
              <li key={s.label} className="vp-item">
                <h3 className="vp-title">{s.label}</h3>
                <p className="vp-text">{s.text}</p>
                <audio className="vp-audio" controls preload="none" src={LISTENING_BASE + (s.file ?? sayFile(s.text))} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </AuthLayout>
  );
}
