export interface PhysicsChapter {
  number: number;
  title: string;
  summary: string;
  file: string;
}

export const PHYSICS_CHAPTERS: PhysicsChapter[] = [
  {
    number: 1,
    title: 'Understanding Physics & Scientific Models',
    summary: 'How scientific models turn observations into explanations and predictions.',
    file: 'chapter-01.html',
  },
  {
    number: 2,
    title: 'Physical Quantities, Units & Dimensions',
    summary: 'SI quantities, units, dimensions, and dimensional reasoning.',
    file: 'chapter-02.html',
  },
  {
    number: 3,
    title: 'Measurement Techniques & Instruments',
    summary: 'Selecting and using instruments to make reliable measurements.',
    file: 'chapter-03.html',
  },
  {
    number: 4,
    title: 'Experimental Methods, Errors & Uncertainty',
    summary: 'Planning fair investigations and interpreting measurement uncertainty.',
    file: 'chapter-04.html',
  },
  {
    number: 5,
    title: 'Mathematics, Graphs & Vectors',
    summary: 'Using equations, graphs, and vectors to describe physical systems.',
    file: 'chapter-05.html',
  },
  {
    number: 6,
    title: 'Motion, Position & Reference Frames',
    summary: 'Position, reference frames, distance, and displacement.',
    file: 'chapter-06.html',
  },
  {
    number: 7,
    title: 'Speed & Velocity',
    summary: 'Speed and velocity as scalar and vector descriptions of motion.',
    file: 'chapter-07.html',
  },
  {
    number: 8,
    title: 'Acceleration & Motion Graphs',
    summary: 'Acceleration, motion graphs, and changes in velocity.',
    file: 'chapter-08.html',
  },
  {
    number: 9,
    title: 'Forces & Free-Body Diagrams',
    summary: 'Identifying forces and representing them with free-body diagrams.',
    file: 'chapter-09.html',
  },
  {
    number: 10,
    title: "Newton’s Laws of Motion",
    summary: 'Applying Newton’s laws to motion, forces, and physical systems.',
    file: 'chapter-10.html',
  },
];