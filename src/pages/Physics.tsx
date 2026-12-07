import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Atom, BookOpen, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { PHYSICS_CHAPTERS } from '@/data/physicsChapters';

const Physics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedChapter = Number(searchParams.get('chapter') ?? '1');
  const activeChapter = PHYSICS_CHAPTERS.find((chapter) => chapter.number === requestedChapter)
    ?? PHYSICS_CHAPTERS.find((chapter) => chapter.number === 1);

  if (!activeChapter) return null;

  const activeIndex = PHYSICS_CHAPTERS.findIndex((chapter) => chapter.number === activeChapter.number);
  const previousChapter = PHYSICS_CHAPTERS[activeIndex - 1];
  const nextChapter = PHYSICS_CHAPTERS[activeIndex + 1];
  const chapterSrc = `${import.meta.env.BASE_URL}physics/chapters/${activeChapter.file}`;

  const selectChapter = (number: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('chapter', String(number));
    setSearchParams(nextParams, { replace: true });
  };

  const chapterButton = (number: number, compact = false) => {
    const chapter = PHYSICS_CHAPTERS.find((item) => item.number === number);
    if (!chapter) return null;

    const isActive = chapter.number === activeChapter.number;
    return (
      <Button
        key={chapter.number}
        type="button"
        variant={isActive ? 'secondary' : 'ghost'}
        aria-current={isActive ? 'page' : undefined}
        aria-label={`Open chapter ${String(chapter.number).padStart(2, '0')}: ${chapter.title}`}
        onClick={() => selectChapter(chapter.number)}
        className={compact
          ? 'h-10 shrink-0 gap-2 px-3 text-left'
          : 'h-auto w-full justify-start gap-3 whitespace-normal px-3 py-3 text-left'}
      >
        <span className="font-mono text-xs font-semibold text-primary">
          {String(chapter.number).padStart(2, '0')}
        </span>
        <span className={compact ? 'max-w-[68vw] truncate text-xs sm:max-w-none' : 'min-w-0 flex-1 truncate text-sm'}>
          {compact ? chapter.title : chapter.title}
        </span>
      </Button>
    );
  };

  return (
    <Layout>
      <Helmet>
        <title>Physics | Econ Nexus</title>
        <meta name="description" content="Study Physics through ten interactive chapters covering scientific models, measurement, motion, and forces." />
      </Helmet>
      <section className="section-mobile">
        <div className="mx-auto w-[95%] max-w-[1400px]">
          <header className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <Atom className="h-4 w-4" /> STEM Sciences
              </div>
              <h1 className="font-serif text-3xl font-bold uppercase text-silver-bright sm:text-4xl">Physics</h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Ten interactive chapters, from scientific models and measurement through motion and Newton’s laws.
              </p>
            </div>
            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link to="/chat?subject=physics">
                <Sparkles className="mr-2 h-4 w-4" /> Ask the Physics Tutor
              </Link>
            </Button>
          </header>

          <div className="mb-4 flex items-center justify-between gap-3 border-y border-primary/15 py-3 lg:hidden">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Chapter index
            </span>
            <nav aria-label="Physics chapter index" className="flex min-w-0 gap-2 overflow-x-auto pb-1">
              {PHYSICS_CHAPTERS.map((chapter) => chapterButton(chapter.number, true))}
            </nav>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-7">
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <BookOpen className="h-4 w-4 text-primary" /> Chapters 01–10
                </div>
                <nav aria-label="Physics chapter index" className="max-h-[calc(100dvh-8rem)] space-y-1 overflow-y-auto border-l border-primary/15 pl-2">
                  {PHYSICS_CHAPTERS.map((chapter) => chapterButton(chapter.number))}
                </nav>
              </div>
            </aside>

            <main className="min-w-0">
              <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    Chapter {String(activeChapter.number).padStart(2, '0')} of {PHYSICS_CHAPTERS.length}
                  </p>
                  <h2 className="font-serif text-xl font-bold text-silver-bright sm:text-2xl">{activeChapter.title}</h2>
                  <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{activeChapter.summary}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Previous chapter"
                    title="Previous chapter"
                    disabled={!previousChapter}
                    onClick={() => previousChapter && selectChapter(previousChapter.number)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Next chapter"
                    title="Next chapter"
                    disabled={!nextChapter}
                    onClick={() => nextChapter && selectChapter(nextChapter.number)}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-md border border-primary/20 bg-card/60">
                <iframe
                  key={activeChapter.number}
                  src={chapterSrc}
                  title={`Physics chapter ${activeChapter.number}: ${activeChapter.title}`}
                  sandbox="allow-scripts"
                  referrerPolicy="no-referrer"
                  className="block h-[72dvh] min-h-[540px] w-full md:h-[80dvh] md:min-h-[660px] md:max-h-[1100px]"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-3 border-t border-primary/15 pt-4">
                {previousChapter ? (
                  <Button type="button" variant="outline" onClick={() => selectChapter(previousChapter.number)} className="min-w-0 justify-start">
                    <ArrowLeft className="mr-2 h-4 w-4 shrink-0" />
                    <span className="truncate">{previousChapter.title}</span>
                  </Button>
                ) : <span />}
                {nextChapter ? (
                  <Button type="button" variant="outline" onClick={() => selectChapter(nextChapter.number)} className="min-w-0 justify-end">
                    <span className="truncate">{nextChapter.title}</span>
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                  </Button>
                ) : <span />}
              </div>
            </main>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Physics;