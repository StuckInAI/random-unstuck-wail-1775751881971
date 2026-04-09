import { MiniGame } from '../types/index';

export const allGames: MiniGame[] = [
  {
    id: '1',
    title: 'Two Truths & A Pivot',
    category: 'icebreaker',
    description: 'A startup twist on a classic. Share two real pivots your company made and one fake one. Others guess which is the lie.',
    duration: '10 min',
    players: '3–10',
    emoji: '🔄',
    color: '#6C63FF',
    instructions: [
      'Each founder shares 3 company pivots — 2 real, 1 made up.',
      'Others vote on which pivot is the lie.',
      'The founder reveals the answer and explains the real pivots.',
      'Rotate until everyone has shared.'
    ]
  },
  {
    id: '2',
    title: 'Elevator Pitch Roulette',
    category: 'pitch',
    description: 'Randomly assigned absurd constraints make you pitch your startup in under 60 seconds. Sharpen your messaging under pressure.',
    duration: '15 min',
    players: '2–8',
    emoji: '🎰',
    color: '#FF6584',
    instructions: [
      'Each person draws a random constraint card.',
      'You have 30 seconds to prep.',
      'Give your pitch under 60 seconds with the constraint.',
      'Group rates on clarity and creativity from 1-5.'
    ]
  },
  {
    id: '3',
    title: 'Minimum Viable Argument',
    category: 'brainstorm',
    description: 'Debate a startup opinion using only 3 sentences. Forces clarity and concision in your thinking.',
    duration: '20 min',
    players: '4–12',
    emoji: '⚡',
    color: '#43B89C',
    instructions: [
      'Facilitator picks a hot startup take.',
      'Split into two teams: For and Against.',
      'Each team has 2 minutes to craft a 3-sentence argument.',
      'Teams present, then open floor debate for 5 minutes.',
      'Vote on which argument was most convincing.'
    ]
  },
  {
    id: '4',
    title: 'Feature Graveyard',
    category: 'team',
    description: 'Eulogize a feature you killed. Share what you learned and toast to the fallen idea.',
    duration: '15 min',
    players: '2–6',
    emoji: '⚰️',
    color: '#8B5CF6',
    instructions: [
      'Each founder picks a feature or product they killed.',
      'Write a 1-minute eulogy for it: what it was, why it died, what you learned.',
      'Deliver the eulogy dramatically.',
      'Group raises a toast and shares one takeaway.',
      'Optional: Draw a headstone for it.'
    ]
  },
  {
    id: '5',
    title: 'Investor Hot Seat',
    category: 'pitch',
    description: 'One founder pitches, one plays a notoriously difficult investor archetype. Practice handling hard questions.',
    duration: '20 min',
    players: '2–10',
    emoji: '💼',
    color: '#F59E0B',
    instructions: [
      'One person pitches their startup in 2 minutes.',
      'Another person draws an investor archetype card.',
      'The investor grills the founder for 3 minutes in character.',
      'Group gives feedback on how the founder handled pressure.',
      'Rotate roles.'
    ]
  },
  {
    id: '6',
    title: 'Crazy 8s Sprint',
    category: 'brainstorm',
    description: 'Sketch 8 different solutions to a real problem in 8 minutes. No judgment, just velocity.',
    duration: '20 min',
    players: '2–20',
    emoji: '✏️',
    color: '#EC4899',
    instructions: [
      'Define a shared problem statement in 1 sentence.',
      'Fold a piece of paper into 8 sections.',
      'Set a timer: 1 minute per panel.',
      'Sketch or describe 1 solution idea per panel — no repeats.',
      'Share your sketches and vote on the most promising idea.'
    ]
  },
  {
    id: '7',
    title: 'The Assumption Buster',
    category: 'brainstorm',
    description: 'List your biggest business assumptions, then argue why each one is completely wrong.',
    duration: '15 min',
    players: '1–6',
    emoji: '💣',
    color: '#EF4444',
    instructions: [
      'Each person writes their top 5 assumptions about their business.',
      'Swap lists with a partner.',
      'Your partner has 3 minutes to attack each assumption.',
      'Discuss which assumptions feel most fragile.',
      'Identify 1 assumption to test this week.'
    ]
  },
  {
    id: '8',
    title: 'Speed Networking Bingo',
    category: 'icebreaker',
    description: 'Find founders who match squares on your bingo card. First to complete a row wins.',
    duration: '20 min',
    players: '10–50',
    emoji: '🎯',
    color: '#3B82F6',
    instructions: [
      'Each person gets a bingo card with founder traits.',
      'Mingle and find a real person who matches each square.',
      'Get their signature or initials in the square.',
      'First to complete a row wins!',
      'Bonus: share the most interesting person you met.'
    ]
  },
  {
    id: '9',
    title: 'Pomodoro Challenge',
    category: 'focus',
    description: 'Compete in a 25-minute focused work sprint. Share what you accomplished and celebrate wins.',
    duration: '30 min',
    players: '2–20',
    emoji: '🍅',
    color: '#F97316',
    instructions: [
      'Everyone sets ONE goal they will complete in 25 minutes.',
      'Share your goal out loud with the group.',
      'Start the timer — NO distractions allowed.',
      'After 25 minutes, each person shares what they accomplished.',
      'Group celebrates the biggest win with applause.'
    ]
  },
  {
    id: '10',
    title: 'Failure Resume',
    category: 'team',
    description: 'Build a resume of your proudest failures. Reframe setbacks as a portfolio of learning.',
    duration: '20 min',
    players: '2–8',
    emoji: '📄',
    color: '#6366F1',
    instructions: [
      'Everyone writes a "Failure Resume" — 3 roles or projects that failed.',
      'For each failure: what happened, what you learned, what you would do differently.',
      'Present your failure resume in 2 minutes.',
      'Group votes on the most impressive failure (most learning extracted).',
      'Winner gets a symbolic trophy emoji 🏆.'
    ]
  },
  {
    id: '11',
    title: 'Energy Auction',
    category: 'energy',
    description: 'Bid fake currency on which tasks energize vs drain you. Reveal team energy patterns.',
    duration: '15 min',
    players: '3–12',
    emoji: '💰',
    color: '#10B981',
    instructions: [
      'Each person gets 100 energy coins to spend.',
      'A list of 10 tasks is revealed (e.g., cold calling, writing docs, user interviews).',
      'Bid coins on tasks that energize you most.',
      'Reveal bids and discuss patterns: who lights up for what?',
      'Use insights to better delegate tasks in your team.'
    ]
  },
  {
    id: '12',
    title: 'The Morning Standup Olympics',
    category: 'energy',
    description: 'Make standups fun with a twist: each person presents their update as a different character.',
    duration: '10 min',
    players: '3–15',
    emoji: '🏅',
    color: '#F43F5E',
    instructions: [
      'Draw a character card (e.g., pirate, news anchor, sports commentator).',
      'Give your standard standup update — but fully in character.',
      'Keep it to 60 seconds per person.',
      'Group votes on best performance.',
      'Winner gets the golden mic emoji for the week 🎤.'
    ]
  }
];

export const categories = [
  { id: 'all', label: 'All Games', emoji: '🎮' },
  { id: 'icebreaker', label: 'Icebreakers', emoji: '🧊' },
  { id: 'pitch', label: 'Pitch Practice', emoji: '🎤' },
  { id: 'brainstorm', label: 'Brainstorm', emoji: '🧠' },
  { id: 'team', label: 'Team Building', emoji: '🤝' },
  { id: 'focus', label: 'Focus', emoji: '🎯' },
  { id: 'energy', label: 'Energy Boost', emoji: '⚡' }
];
