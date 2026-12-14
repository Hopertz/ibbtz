import { Container } from '../../common/Container';
import Reveal from '@/components/common/Reveal';
import video from '@/assets/video/legacy-code-highlights.mp4';
import poster from '@/assets/video/legacy-code-highlights.jpg';

// preload="none": nothing of the video is downloaded until the visitor presses play.
const HighlightsVideo = () => (
  <section id="highlights" className="section scroll-mt-20 bg-ivory" aria-labelledby="highlights-title">
    <Container>
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="eyebrow justify-center">Impact Business Awards 2026</p>
        <h2 id="highlights-title" className="mt-5 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
          Highlights from The Legacy Code
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          A look back at the breakfast on 11 December 2026 at the Hyatt, Dar es Salaam.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
        <video
          className="aspect-video w-full rounded-sm bg-navy shadow-xl"
          src={video}
          poster={poster}
          preload="none"
          controls
          playsInline
          width={640}
          height={360}
        >
          Your browser cannot play this video.
        </video>
      </Reveal>
    </Container>
  </section>
);

export default HighlightsVideo;
