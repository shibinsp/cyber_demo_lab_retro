import { Room, Difficulty, User } from '../types';

// Initial Mock Data
let ROOMS: Room[] = [
  {
    id: '1',
    title: 'Intro to Offensive Security',
    description: 'Learn the basics of offensive security, ethical hacking, and penetration testing methodologies.',
    difficulty: Difficulty.EASY,
    tags: ['Security', 'Web', 'Beginner'],
    userCount: 12503,
    imageUrl: 'https://picsum.photos/seed/sec/800/300',
    progress: 10,
    created: '2023-10-01',
    tasks: [
      {
        id: 't1',
        title: 'Task 1: Introduction',
        description: 'Welcome to the room! This room will cover the basics of offensive security.',
        questions: [
          { id: 'q1', text: 'Read the above and proceed.', answer: 'No Answer Needed', isCorrect: true, hasAnswered: true }
        ]
      },
      {
        id: 't2',
        title: 'Task 2: What is Offensive Security?',
        description: 'Offensive security (or "Red Teaming") involves simulating attacks on your own systems to find weaknesses.',
        questions: [
          { id: 'q2', text: 'What involves simulating attacks on your own systems?', answer: 'offensive security', isCorrect: false }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Linux Fundamentals',
    description: 'Master the Linux command line. Essential for any hacker.',
    difficulty: Difficulty.MEDIUM,
    tags: ['Linux', 'OS', 'Commands'],
    userCount: 8900,
    imageUrl: 'https://picsum.photos/seed/linux/800/300',
    progress: 0,
    created: '2023-11-15',
    tasks: []
  },
  {
    id: '3',
    title: 'OWASP Top 10',
    description: 'Deep dive into the top 10 most critical web application security risks.',
    difficulty: Difficulty.HARD,
    tags: ['Web', 'OWASP', 'Injection'],
    userCount: 5400,
    imageUrl: 'https://picsum.photos/seed/owasp/800/300',
    progress: 0,
    created: '2023-12-05',
    tasks: []
  }
];

// Service Methods
export const DataService = {
  getRooms: async (): Promise<Room[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([...ROOMS]), 300));
  },

  getRoomById: async (id: string): Promise<Room | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(ROOMS.find(r => r.id === id)), 200));
  },

  saveRoom: async (room: Room): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = ROOMS.findIndex(r => r.id === room.id);
        if (index >= 0) {
          ROOMS[index] = room;
        } else {
          ROOMS.push(room);
        }
        resolve();
      }, 500);
    });
  },

  deleteRoom: async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        ROOMS = ROOMS.filter(r => r.id !== id);
        resolve();
      }, 400);
    });
  },

  createRoom: (): Room => {
    return {
      id: crypto.randomUUID(),
      title: 'New Room',
      description: 'Room description...',
      difficulty: Difficulty.INFO,
      tags: [],
      userCount: 0,
      imageUrl: 'https://picsum.photos/seed/new/800/300',
      progress: 0,
      tasks: [],
      created: new Date().toISOString().split('T')[0]
    };
  }
};
