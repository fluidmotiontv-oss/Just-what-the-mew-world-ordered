import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Download,
  Maximize2,
  Minimize2,
  FastForward,
  Rewind,
  Sparkles,
  Radio,
  Clock,
  Mic,
  FileText,
  Sliders,
  Layers,
} from 'lucide-react';
import { ambientAudio } from '../audio/ambientAudio';

export interface BroadcastSegment {
  id: string;
  number: string;
  title: string;
  theme: string;
  pacingMood: string;
  audioToneFrequency: number; // Hz for synthesizer cue
  content: string;
}

export const DRAGON9_BROADCAST_SEGMENTS: BroadcastSegment[] = [
  {
    id: 'seg-01',
    number: '01',
    title: 'Introduction',
    theme: 'Rethinking time, origin of temporal constraints, the Dragon9 thesis.',
    pacingMood: 'Reflective, provocative, ambient pads.',
    audioToneFrequency: 432,
    content: `Imagine a world where the gentle chime that marks each hour signals not the familiar 60-minute passage, but a brisker, more resonant 54 minutes. The hands of time would sweep more swiftly, subtly recalibrating the rhythm of existence. This is not the premise of speculative fiction but the radical proposal of the Dragon9 54 minute hour—a system poised to challenge the very substrate of daily life.

Timekeeping, often perceived as immutable, is in truth a tapestry woven by culture, science, and power. Societies have long organized themselves around temporal conventions, yet rarely do we interrogate their origins or consider their alternatives. In an era marked by accelerated change and mounting cognitive demands, the question looms: are our inherited measures of time still fit for purpose?

This essay contends that the Dragon9 54 minute hour, though initially unorthodox, offers a transformative framework for aligning human activity with natural cycles, enhancing productivity, and fostering innovation. It is time—quite literally—to rethink the hour.`,
  },
  {
    id: 'seg-02',
    number: '02',
    title: 'The Historical Contingency of the 60-minute Hour',
    theme: 'Mesopotamian base-60 math, fluid indigenous time, artificial clocks.',
    pacingMood: 'Rhythmic, steady, historical/documentary tone.',
    audioToneFrequency: 324,
    content: `To appreciate the radicalism of the Dragon9 proposal, one must first understand the contingency of the hour as a unit. The 60-minute hour, now ubiquitous, is not a product of nature but of human invention. Its origins lie in the sexagesimal (base-60) system of ancient Mesopotamia, a numerical structure prized for its divisibility (Whitrow 29). The Babylonians, inheriting mathematical traditions from the Sumerians, partitioned the day and night into twelve hours each, and, over centuries, these hours became standardized at 60 minutes apiece in coordination with astronomical observations and calendrical reforms.

Yet, this system was neither universal nor uncontested. Ancient Egyptians, for instance, divided the day differently, with hours of variable length depending on the season (Whitrow 42). In medieval Europe, the canonical hours of prayer divided the day according to liturgical needs rather than precise increments. Even today, indigenous temporalities—such as Toba Batak timekeeping in Indonesia—reflect fluid, event-based hours (Zerubavel 87).

The dominance of the 60-minute hour, then, is an artifact of historical contingency, reinforced by colonial expansion and technological standardization. The adoption of mechanical clocks in the early modern period cemented this metric, but only after centuries of negotiation and resistance (Gleick 54). What is crucial is that the hour, as a temporal unit, has always been open to contestation and revision. To treat it as sacrosanct is to ignore the historical dynamism of time itself.`,
  },
  {
    id: 'seg-03',
    number: '03',
    title: 'Cognitive and Biological Rhythms: The Case for 54 Minutes',
    theme: 'Ultradian 50–55 min cycles, Kleitman, Pomodoro alignment.',
    pacingMood: 'Energetic, focused, mid-tempo groove.',
    audioToneFrequency: 540,
    content: `If the 60-minute hour is an arbitrary inheritance, what might justify its replacement with a 54-minute interval? Here, the insights of chronobiology and cognitive science are instructive. Human attention, productivity, and physiological cycles do not neatly align with the hour as currently constituted. Instead, research reveals that cognitive performance often follows ultradian rhythms—cycles shorter than the circadian day—typically ranging from 50 to 90 minutes (Kleitman 123).

For instance, the "basic rest-activity cycle" identified by Nathaniel Kleitman demonstrates a recurring pattern of heightened alertness followed by a trough, with optimal work periods clustered around 50 to 55 minutes (Kleitman 125). This has been echoed in modern productivity methodologies such as the Pomodoro Technique, which prescribes focused work intervals of 25 or 50 minutes punctuated by short breaks—a tacit acknowledgment of the mismatch between the hourly clock and human mental stamina.

Moreover, educational research indicates that classroom sessions exceeding 50 minutes see diminishing returns in attention and retention (Rosa 311). Workplaces that experiment with sub-hourly sessions or flexible scheduling report improvements in both morale and output. The Dragon9 54 minute hour, therefore, is not an arbitrary recalibration; it is an attempt to synchronize the social clock with the biological one. By reducing the hour to 54 minutes, societies could structure tasks, meetings, and breaks in ways that better reflect the natural ebb and flow of human energy.`,
  },
  {
    id: 'seg-04',
    number: '04',
    title: 'Productivity and Societal Organization',
    theme: 'Beyond 9-to-5, restructuring modern workflows and education.',
    pacingMood: 'Dynamic, forward-looking.',
    audioToneFrequency: 486,
    content: `The implications of adopting a 54-minute hour extend beyond the individual to the structures of work, education, and social organization. The traditional 9-to-5 workday, built on the scaffolding of the 60-minute hour, is increasingly critiqued as an artifact of industrial-era constraints ill-suited to postindustrial realities (Rosa 314). The Dragon9 hour, by contrast, invites a reconsideration of scheduling at every scale.

Consider the mathematics: a 24-hour day composed of Dragon9 hours yields 26.67 hours, requiring a redivision of the day or the adoption of 24 Dragon9 hours with slightly shorter days—an adjustment not dissimilar in magnitude to historical calendar reforms. The key point is that daily routines—work shifts, school periods, and even meal times—could be restructured to capitalize on periods of maximal efficiency and attention.

Empirical evidence from organizations that have experimented with alternative work cycles—such as the "52-17" rule (52 minutes of work followed by 17 minutes of rest)—suggests measurable gains in productivity and well-being (Gleick 201). Educational institutions that pilot shorter class periods report not only better academic outcomes but also improved student engagement. In an increasingly globalized and digitally mediated world, the rigidities of the 60-minute hour appear less as a necessity and more as an anachronism ripe for revision.`,
  },
  {
    id: 'seg-05',
    number: '05',
    title: 'Technological and Cultural Innovation',
    theme: 'Digital clock flexibility, global synchronization, internet culture.',
    pacingMood: 'Futuristic, subtle synth arpeggios.',
    audioToneFrequency: 648,
    content: `What is perhaps most compelling about the Dragon9 proposal is its potential to catalyze technological and cultural innovation. New temporal architectures have historically accompanied, and sometimes precipitated, profound shifts in social organization. The transition from sundials to mechanical clocks, for example, enabled the rise of industrial capitalism and modern bureaucracy (Zerubavel 104). The introduction of standardized time zones was essential to the functioning of railways and telecommunication.

In the digital era, timekeeping is no longer constrained by the mechanical limits of gears and escapements. Software can accommodate any unit—be it a Dragon9 hour, a metric day, or a personalized cycle. Flexible timekeeping would allow for the synchronization of global teams across multiple time zones, the optimization of server loads, and the fine-tuning of social media algorithms to human attention spans.

Moreover, cultural innovation often follows from structural shifts in time. Artistic movements, religious rituals, and civic practices adapt to new temporalities. The Dragon9 hour could become a symbol of postmodern adaptability—a marker of a society willing to experiment with its most basic conventions in the pursuit of greater flourishing. The history of time reform, from the French Revolutionary decimal clock to the Swatch Internet Time, demonstrates that while not all innovations endure, each expands the horizon of what is imaginable (Gleick 213).`,
  },
  {
    id: 'seg-06',
    number: '06',
    title: 'Addressing Objections: Tradition, Complexity, and Social Disruption',
    theme: 'Seamless digital transition, New Zealand Daylight Savings comparison.',
    pacingMood: 'Reassuring, practical, grounded.',
    audioToneFrequency: 384,
    content: `No argument for radical change can avoid the weight of tradition and the fear of disruption. Critics of the Dragon9 hour will undoubtedly invoke the complexity of transition and the risk of social dislocation. These concerns are not trivial. The inertia of established systems, the cost of recalibrating clocks and schedules, and the psychological comfort of familiar patterns all constitute formidable barriers.

Yet, history offers examples of even more profound temporal reforms. The adoption of the Gregorian calendar in Catholic Europe, for instance, entailed the skipping of ten days and widespread confusion (Zerubavel 119). The international standardization of time zones, imposed in the 19th century, required a global negotiation of interests. In both cases, transitional mechanisms—dual dating, public education campaigns, and phased rollouts—softened the impact and ultimately led to greater coordination.*

Moreover, the complexity of the change must be weighed against the potential benefits. If the Dragon9 hour yields even modest gains in productivity, well-being, and innovation, the long-term return could justify the initial disruption. Technological infrastructure now allows for parallel systems to coexist during transition periods, minimizing confusion. Importantly, the argument that "it has always been this way" is not, by itself, a justification for continued adherence to a suboptimal system.`,
  },
  {
    id: 'seg-07',
    number: '07',
    title: 'Emotional and Philosophical Appeals: Reclaiming Human Agency Over Time',
    theme: 'Heidegger, temporal self-determination, community empowerment.',
    pacingMood: 'Spacious, deep sub-bass resonance.',
    audioToneFrequency: 216,
    content: `Beyond the practical and cognitive arguments, the adoption of the Dragon9 hour carries profound emotional and philosophical resonance. Time, as philosophers from Augustine to Heidegger have noted, is not merely a neutral container but a structuring force in human experience. The way we measure and segment time shapes our sense of agency, possibility, and meaning (Heidegger 378).

The Dragon9 hour symbolizes a collective act of agency—an assertion that temporal structures are within human control, not imposed by fate or nature. In an era where many feel alienated by abstract systems, the possibility of reimagining time is a potent antidote to fatalism. It invites communities to ask: What rhythms best foster flourishing? How might we adapt the scaffolding of daily life to our own needs, rather than bending ourselves to inherited forms?

Narratives abound of communities reclaiming their calendars—be it indigenous groups resisting colonial time or artists experimenting with alternative schedules. The Dragon9 hour becomes not just a technical fix but an emblem of adaptability and self-determination. Its adoption would signal a willingness to interrogate even the most basic assumptions in pursuit of a more humane and responsive society.`,
  },
  {
    id: 'seg-08',
    number: '08',
    title: 'Synthesis: The Dragon9 Hour as a Catalyst for Temporal Renaissance',
    theme: 'Synthesis, call for temporal renaissance & non-disruptive mechanics.',
    pacingMood: 'Inspiring, crescendo to climax.',
    audioToneFrequency: 864,
    content: `What emerges from this analysis is not merely a case for a technical adjustment, but a vision of temporal renaissance. The Dragon9 54 minute hour offers a prism through which to rethink the architecture of time. By foregrounding the contingency of inherited systems, aligning social rhythms with biological ones, and embracing the possibilities of technological adaptation, the proposal transcends its apparent eccentricity.

To be sure, the path to adoption would be neither simple nor swift. It would require a coalition of scholars, technologists, policymakers, and communities willing to experiment at the edge of convention. Yet, as history attests, the most significant innovations often begin as provocations—inviting skepticism before inspiring transformation.

The Dragon9 hour is, at heart, an invitation: to reclaim agency over the structures that govern our days, to align our collective lives with the rhythms that best serve us, and to imagine a more adaptive and innovative future. In a world increasingly defined by the acceleration of change, the courage to reimagine even the hour may prove indispensable.

---

Explanatory Note on Non-Disruptive Transition Mechanics:
Modern digital infrastructure offers a unique, entirely seamless avenue for adoption. Because temporal displays are predominantly software-driven across mobile devices, desktop OS, and smart wearables, transitioning to a new system does not require physical overhaul or societal friction. Consider how daylight savings time operates in New Zealand: overnight, digital clocks automatically shift behind the scenes without user intervention—people simply wake up synchronized to the new hour. Similarly, a Dragon9 clock engine can run concurrently alongside standard time as an ambient background layer. By implementing subtle, color-coded numerical displays on phones and computers that gradually shift through the daily cycle, users can visually adapt to the new rhythm without disruption. Over time, as the ambient clock phases up and the legacy system phases down, society integrates the new standard seamlessly—most people wouldn't even realize the shift was occurring until they felt the cognitive benefits.

---

Works Cited:
• Gleick, James. Faster: The Acceleration of Just About Everything. Pantheon, 1999.
• Heidegger, Martin. Being and Time. Translated by John Macquarrie and Edward Robinson, Harper & Row, 1962.
• Kleitman, Nathaniel. Sleep and Wakefulness. University of Chicago Press, 1963.
• Rosa, Hartmut. Social Acceleration: A New Theory of Modernity. Columbia University Press, 2013.
• Whitrow, G.J. Time in History: Views of Time from Prehistory to the Present Day. Oxford University Press, 1988.
• Zerubavel, Eviatar. The Seven Day Circle: The History and Meaning of the Week. University of Chicago Press, 1985.`,
  },
];

interface BroadcastStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStorefront?: () => void;
}

export const BroadcastStudioModal: React.FC<BroadcastStudioModalProps> = ({
  isOpen,
  onClose,
  onOpenStorefront,
}) => {
  const [selectedSegmentIdx, setSelectedSegmentIdx] = useState<number>(0);
  const [isPlayingVoiceover, setIsPlayingVoiceover] = useState<boolean>(false);
  const [isTeleprompterFullscreen, setIsTeleprompterFullscreen] = useState<boolean>(false);
  const [isAutoScrollActive, setIsAutoScrollActive] = useState<boolean>(false);
  const [scrollSpeed, setScrollSpeed] = useState<number>(1);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [copied, setCopied] = useState<boolean>(false);

  const teleprompterRef = useRef<HTMLDivElement>(null);
  const currentSegment = DRAGON9_BROADCAST_SEGMENTS[selectedSegmentIdx];

  // Auto-scroll loop for teleprompter
  useEffect(() => {
    if (!isAutoScrollActive) return;
    const interval = setInterval(() => {
      if (teleprompterRef.current) {
        teleprompterRef.current.scrollTop += scrollSpeed * 1.2;
      }
    }, 40);
    return () => clearInterval(interval);
  }, [isAutoScrollActive, scrollSpeed]);

  // Clean up speech synthesis on unmount or close
  useEffect(() => {
    return () => {
      ambientAudio.stopSpeaking();
    };
  }, []);

  if (!isOpen) return null;

  const handleToggleVoiceover = () => {
    if (isPlayingVoiceover) {
      ambientAudio.stopSpeaking();
      setIsPlayingVoiceover(false);
      setIsAutoScrollActive(false);
    } else {
      ambientAudio.playSound('page');
      setIsPlayingVoiceover(true);
      setIsAutoScrollActive(true);

      // Start speech synthesis with auto-advance
      ambientAudio.speak(currentSegment.content, () => {
        setIsPlayingVoiceover(false);
        setIsAutoScrollActive(false);
        // If not last segment, auto-advance
        if (selectedSegmentIdx < DRAGON9_BROADCAST_SEGMENTS.length - 1) {
          setTimeout(() => {
            setSelectedSegmentIdx(prev => prev + 1);
          }, 800);
        }
      });
    }
  };

  const handleSelectSegment = (idx: number) => {
    ambientAudio.playSound('click');
    ambientAudio.stopSpeaking();
    setIsPlayingVoiceover(false);
    setIsAutoScrollActive(false);
    setSelectedSegmentIdx(idx);
    if (teleprompterRef.current) {
      teleprompterRef.current.scrollTop = 0;
    }
  };

  const handleCopyScript = () => {
    const fullText = `# The Dragon9 54-Minute Hour: Architectural Script & Essay\n\n` +
      DRAGON9_BROADCAST_SEGMENTS.map(s => `### ${s.number}. ${s.title}\nPacing Mood: ${s.pacingMood}\n\n${s.content}\n`).join('\n\n');
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    ambientAudio.playSound('chime');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadScript = () => {
    ambientAudio.playSound('page');
    const fullText = `# The Dragon9 54-Minute Hour: Architectural Script & Essay\nPurpose: Comprehensive Script & Blueprint for Media Voiceover, Video Production, and Broadcast\n\n` +
      DRAGON9_BROADCAST_SEGMENTS.map(s => `## Segment ${s.number}: ${s.title}\nTheme: ${s.theme}\nPacing / Audio Mood: ${s.pacingMood}\n\n${s.content}\n`).join('\n\n');

    const blob = new Blob([fullText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dragon9_54_Minute_Hour_Architectural_Script.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  const wordCount = currentSegment.content.trim().split(/\s+/).length;
  const estimatedReadMinutes = (wordCount / 130).toFixed(1);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/90 backdrop-blur-2xl animate-fade-in ${
      isTeleprompterFullscreen ? 'p-0' : ''
    }`}>
      <div className={`relative w-full max-w-5xl flex flex-col rounded-2xl bg-[#090d16] border border-cyan-500/40 shadow-[0_0_80px_rgba(6,182,212,0.25)] overflow-hidden ${
        isTeleprompterFullscreen ? 'h-screen max-w-none rounded-none border-none' : 'max-h-[92vh]'
      }`}>
        {/* Top Broadcast Studio Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#060810]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-400">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  Dragon9 Media Voiceover & Broadcast Studio
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  8 Production Segments
                </span>
              </div>
              <h3 className="text-sm font-semibold text-neutral-200">
                Architectural Script & Teleprompter Suite
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsTeleprompterFullscreen(!isTeleprompterFullscreen)}
              title={isTeleprompterFullscreen ? 'Exit Fullscreen' : 'Fullscreen Teleprompter'}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
            >
              {isTeleprompterFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                ambientAudio.stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Segment Selector Carousel / Timeline */}
        <div className="flex items-center gap-1.5 px-6 py-2.5 bg-[#070a12] border-b border-neutral-800/80 overflow-x-auto scrollbar-none text-xs font-mono">
          {DRAGON9_BROADCAST_SEGMENTS.map((seg, idx) => {
            const isSelected = selectedSegmentIdx === idx;
            return (
              <button
                key={seg.id}
                onClick={() => handleSelectSegment(idx)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200 border border-transparent'
                }`}
              >
                <span className="text-[10px] opacity-60">{seg.number}</span>
                <span>{seg.title.replace('The ', '').split(':')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Current Segment Direction Badge & Audio Mood Banner */}
        <div className="px-6 py-3 bg-[#0a0e1a] border-b border-neutral-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-cyan-400 font-mono font-bold uppercase">
              Segment {currentSegment.number}:
            </span>
            <span className="text-neutral-200 font-sans font-semibold">
              {currentSegment.title}
            </span>
            <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-neutral-700" />
            <span className="hidden md:inline-block font-mono text-[11px] text-amber-300 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/30">
              Mood: {currentSegment.pacingMood}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>~{estimatedReadMinutes} min read ({wordCount} words)</span>
            </span>
          </div>
        </div>

        {/* Teleprompter Display Box */}
        <div
          ref={teleprompterRef}
          className={`flex-1 overflow-y-auto px-6 sm:px-12 py-8 bg-[#050810] text-neutral-100 font-sans transition-all leading-relaxed ${
            fontSize === 'xlarge'
              ? 'text-xl sm:text-2xl sm:leading-loose'
              : fontSize === 'large'
              ? 'text-lg sm:text-xl sm:leading-relaxed'
              : 'text-base sm:text-lg sm:leading-relaxed'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest border-b border-cyan-500/20 pb-2 flex items-center justify-between">
              <span>VOICEOVER SCRIPT // THEME: {currentSegment.theme}</span>
              {isPlayingVoiceover && (
                <span className="flex items-center gap-1.5 text-amber-400 animate-pulse">
                  <Mic className="w-3.5 h-3.5" />
                  <span>VOICEOVER TRANSMITTING</span>
                </span>
              )}
            </div>

            {currentSegment.content.split('\n\n').map((paragraph, pIdx) => {
              if (paragraph.startsWith('---')) {
                return <hr key={pIdx} className="border-neutral-800 my-6" />;
              }
              if (paragraph.startsWith('Works Cited:')) {
                return (
                  <div key={pIdx} className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono text-neutral-400 space-y-1">
                    <h5 className="font-bold text-white uppercase text-[11px] mb-2">Academic Citations</h5>
                    {paragraph.split('\n').slice(1).map((line, lIdx) => (
                      <p key={lIdx}>{line}</p>
                    ))}
                  </div>
                );
              }
              return (
                <p key={pIdx} className="text-neutral-200 tracking-wide">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>

        {/* Teleprompter Control Toolbar */}
        <div className="px-6 py-4 bg-[#070b14] border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          {/* Voiceover & Teleprompter Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleVoiceover}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs font-sans tracking-wide transition-all shadow-lg hover:scale-105 active:scale-95 ${
                isPlayingVoiceover
                  ? 'bg-amber-500 text-neutral-950 shadow-amber-500/20'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-neutral-950 shadow-cyan-500/20'
              }`}
            >
              {isPlayingVoiceover ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlayingVoiceover ? 'Pause Voiceover' : 'Play Voiceover Narration'}</span>
            </button>

            {/* Auto-scroll toggle */}
            <button
              onClick={() => setIsAutoScrollActive(!isAutoScrollActive)}
              className={`px-3 py-2 rounded-xl text-xs font-mono border transition-all ${
                isAutoScrollActive
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              <span>{isAutoScrollActive ? 'Auto-Scroll: ON' : 'Auto-Scroll: OFF'}</span>
            </button>

            {/* Scroll speed selector */}
            {isAutoScrollActive && (
              <div className="flex items-center gap-1 bg-neutral-900 px-2 py-1 rounded-xl border border-neutral-800 text-xs font-mono">
                {[1, 1.5, 2].map(speed => (
                  <button
                    key={speed}
                    onClick={() => setScrollSpeed(speed)}
                    className={`px-2 py-0.5 rounded ${
                      scrollSpeed === speed ? 'bg-cyan-500 text-neutral-950 font-bold' : 'text-neutral-400'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Font Size & Export Actions */}
          <div className="flex items-center gap-2">
            {/* Font size picker */}
            <div className="flex items-center gap-1 bg-neutral-900 px-2.5 py-1.5 rounded-xl border border-neutral-800 text-xs font-mono text-neutral-400">
              <span className="text-[10px] mr-1">FONT:</span>
              {(['normal', 'large', 'xlarge'] as const).map(size => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`px-1.5 py-0.5 rounded capitalize ${
                    fontSize === size ? 'bg-neutral-800 text-cyan-300 font-bold' : 'hover:text-white'
                  }`}
                >
                  {size[0].toUpperCase()}
                </button>
              ))}
            </div>

            {/* Copy Full Script */}
            <button
              onClick={handleCopyScript}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Script'}</span>
            </button>

            {/* Download Script */}
            <button
              onClick={handleDownloadScript}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .MD</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
