// Sign Language Data Structure
export interface SignData {
  id: string;
  title: string;
  category: 'alphabet' | 'number';
  image: string;
  description: string;
  steps: string[];
  tips?: string;
  examples?: string[];
}

export const alphabetSigns: SignData[] = [
  {
    id: 'A',
    title: 'ASL Letter – A',
    category: 'alphabet',
    image: '/Dataset_sample/A-samples/0.jpg',
    description: 'The hand forms a fist with the thumb resting on the side of the index finger. This represents the ASL sign for the letter A.',
    steps: [
      'Make a fist with your hand',
      'Keep your thumb outside, pressed against the side',
      'Keep your hand steady',
      'Palm facing forward or to the side'
    ],
    tips: 'Keep your wrist straight and fingers tightly closed.',
    examples: ['A for Apple', 'A for American Sign Language', 'A for Amazing']
  },
  {
    id: 'B',
    title: 'ASL Letter – B',
    category: 'alphabet',
    image: '/Dataset_sample/B-samples/0.jpg',
    description: 'All four fingers are held together and straight, pointing upward. The thumb is tucked across the palm.',
    steps: [
      'Extend all four fingers together',
      'Keep fingers straight and together',
      'Tuck thumb across your palm',
      'Palm facing forward'
    ],
    tips: 'Keep fingers tightly together with no gaps.',
    examples: ['B for Ball', 'B for Book', 'B for Beautiful']
  },
  {
    id: 'C',
    title: 'ASL Letter – C',
    category: 'alphabet',
    image: '/Dataset_sample/C-samples/0.jpg',
    description: 'The hand forms a curved shape like the letter C. Fingers are curved and thumb is opposite to create a C shape.',
    steps: [
      'Curve all fingers naturally',
      'Position thumb opposite to fingers',
      'Form a C shape',
      'Palm facing to the side'
    ],
    tips: 'Think of holding a small cup or making the letter C with your hand.',
    examples: ['C for Cat', 'C for Cup', 'C for Cool']
  },
  {
    id: 'D',
    title: 'ASL Letter – D',
    category: 'alphabet',
    image: '/Dataset_sample/D-samples/0.jpg',
    description: 'The index finger points up while the thumb and remaining fingers form a circle.',
    steps: [
      'Point index finger straight up',
      'Touch thumb to middle and ring fingers',
      'Form a circle with thumb and other fingers',
      'Palm facing forward'
    ],
    tips: 'The index finger should be firm and straight.',
    examples: ['D for Dog', 'D for Dance', 'D for Dream']
  },
  {
    id: 'E',
    title: 'ASL Letter – E',
    category: 'alphabet',
    image: '/Dataset_sample/E-samples/0.jpg',
    description: 'All fingers are curled down, with fingertips touching the thumb to form a claw-like shape.',
    steps: [
      'Curl all fingers downward',
      'Touch fingertips to thumb',
      'Keep hand compact',
      'Palm facing forward'
    ],
    tips: 'Think of making a claw or grasping motion.',
    examples: ['E for Eagle', 'E for Elephant', 'E for Easy']
  },
  {
    id: 'F',
    title: 'ASL Letter – F',
    category: 'alphabet',
    image: '/Dataset_sample/F-samples/0.jpg',
    description: 'The index finger and thumb form a circle, while the other three fingers point upward.',
    steps: [
      'Touch index finger to thumb making a circle',
      'Extend other three fingers upward',
      'Keep extended fingers together',
      'Palm facing forward'
    ],
    tips: 'The OK sign is similar but this is more formal with straighter fingers.',
    examples: ['F for Fish', 'F for Friend', 'F for Fun']
  },
  {
    id: 'G',
    title: 'ASL Letter – G',
    category: 'alphabet',
    image: '/Dataset_sample/G-samples/0.jpg',
    description: 'The index finger and thumb point horizontally in the same direction, while other fingers are curled.',
    steps: [
      'Point index finger and thumb horizontally',
      'Keep them parallel to each other',
      'Curl remaining fingers',
      'Hand positioned sideways'
    ],
    tips: 'Like pointing a gun shape to the side.',
    examples: ['G for Goat', 'G for Good', 'G for Great']
  },
  {
    id: 'H',
    title: 'ASL Letter – H',
    category: 'alphabet',
    image: '/Dataset_sample/H-samples/0.jpg',
    description: 'Index and middle fingers point horizontally together, while other fingers are curled with thumb tucked.',
    steps: [
      'Extend index and middle fingers together',
      'Point them horizontally',
      'Curl ring and pinky fingers',
      'Tuck thumb'
    ],
    tips: 'Similar to G but with two fingers extended.',
    examples: ['H for House', 'H for Happy', 'H for Heart']
  },
  {
    id: 'I',
    title: 'ASL Letter – I',
    category: 'alphabet',
    image: '/Dataset_sample/I-samples/0.jpg',
    description: 'Only the pinky finger is extended upward, while all other fingers are curled with thumb tucked.',
    steps: [
      'Make a fist',
      'Extend only the pinky finger upward',
      'Keep other fingers curled',
      'Thumb tucked in'
    ],
    tips: 'Like making a promise with your pinky.',
    examples: ['I for Ice', 'I for Island', 'I for Important']
  },
  {
    id: 'K',
    title: 'ASL Letter – K',
    category: 'alphabet',
    image: '/Dataset_sample/K-samples/0.jpg',
    description: 'Index and middle fingers point upward in a V shape, with thumb touching the middle finger.',
    steps: [
      'Extend index and middle fingers in V shape',
      'Place thumb between them touching middle finger',
      'Curl ring and pinky fingers',
      'Palm facing forward'
    ],
    tips: 'Think of a modified peace sign with the thumb up.',
    examples: ['K for Kite', 'K for King', 'K for Kind']
  },
  {
    id: 'L',
    title: 'ASL Letter – L',
    category: 'alphabet',
    image: '/Dataset_sample/L-samples/0.jpg',
    description: 'Index finger points up and thumb points out, forming an L shape. Other fingers are curled.',
    steps: [
      'Extend index finger upward',
      'Extend thumb outward at 90 degrees',
      'Form an L shape',
      'Curl remaining fingers'
    ],
    tips: 'Literally forms the letter L shape.',
    examples: ['L for Lion', 'L for Love', 'L for Light']
  },
  {
    id: 'M',
    title: 'ASL Letter – M',
    category: 'alphabet',
    image: '/Dataset_sample/M-samples/0.jpg',
    description: 'Index, middle, and ring fingers drape over the thumb, while the pinky is curled.',
    steps: [
      'Place thumb across palm',
      'Drape first three fingers over thumb',
      'Curl pinky finger down',
      'Palm facing forward'
    ],
    tips: 'Three fingers over the thumb represents M.',
    examples: ['M for Moon', 'M for Mother', 'M for Music']
  },
  {
    id: 'N',
    title: 'ASL Letter – N',
    category: 'alphabet',
    image: '/Dataset_sample/N-samples/0.jpg',
    description: 'Index and middle fingers drape over the thumb, while ring and pinky are curled.',
    steps: [
      'Place thumb across palm',
      'Drape index and middle fingers over thumb',
      'Curl ring and pinky fingers',
      'Palm facing forward'
    ],
    tips: 'Two fingers over the thumb represents N.',
    examples: ['N for Night', 'N for Nest', 'N for Nice']
  },
  {
    id: 'O',
    title: 'ASL Letter – O',
    category: 'alphabet',
    image: '/Dataset_sample/O-samples/0.jpg',
    description: 'All fingers and thumb form a complete circle, resembling the letter O.',
    steps: [
      'Touch all fingertips to thumb',
      'Form a complete circle',
      'Keep fingers curved',
      'Palm facing forward'
    ],
    tips: 'Make a perfect O shape with your hand.',
    examples: ['O for Orange', 'O for Ocean', 'O for Open']
  },
  {
    id: 'P',
    title: 'ASL Letter – P',
    category: 'alphabet',
    image: '/Dataset_sample/P-samples/0.jpg',
    description: 'Similar to K but pointing downward at a 45-degree angle.',
    steps: [
      'Form K handshape',
      'Point downward at 45-degree angle',
      'Index and middle fingers extended',
      'Thumb between fingers'
    ],
    tips: 'Like K but tilted downward.',
    examples: ['P for Pen', 'P for Peace', 'P for Perfect']
  },
  {
    id: 'Q',
    title: 'ASL Letter – Q',
    category: 'alphabet',
    image: '/Dataset_sample/Q-samples/0.jpg',
    description: 'Similar to G but pointing downward.',
    steps: [
      'Form G handshape',
      'Point index finger and thumb downward',
      'Keep them parallel',
      'Hand tilted down'
    ],
    tips: 'Like G but pointing toward the ground.',
    examples: ['Q for Queen', 'Q for Question', 'Q for Quick']
  },
  {
    id: 'R',
    title: 'ASL Letter – R',
    category: 'alphabet',
    image: '/Dataset_sample/R-samples/0.jpg',
    description: 'Index and middle fingers are crossed, with other fingers curled and thumb tucked.',
    steps: [
      'Extend index and middle fingers',
      'Cross middle finger over index',
      'Curl remaining fingers',
      'Palm facing forward'
    ],
    tips: 'Cross your fingers for good luck!',
    examples: ['R for Rabbit', 'R for Rain', 'R for Red']
  },
  {
    id: 'S',
    title: 'ASL Letter – S',
    category: 'alphabet',
    image: '/Dataset_sample/S-samples/0.jpg',
    description: 'Make a fist with the thumb wrapped across the front of the fingers.',
    steps: [
      'Make a tight fist',
      'Wrap thumb across front of fingers',
      'Keep fist compact',
      'Palm facing forward'
    ],
    tips: 'Thumb should be visible on the outside of the fist.',
    examples: ['S for Sun', 'S for Star', 'S for Smile']
  },
  {
    id: 'T',
    title: 'ASL Letter – T',
    category: 'alphabet',
    image: '/Dataset_sample/T-samples/0.jpg',
    description: 'Thumb is tucked between index and middle fingers in a fist.',
    steps: [
      'Make a fist',
      'Tuck thumb between index and middle fingers',
      'Thumb tip should be visible',
      'Palm facing forward'
    ],
    tips: 'The thumb peeks out between the fingers.',
    examples: ['T for Tree', 'T for Time', 'T for True']
  },
  {
    id: 'U',
    title: 'ASL Letter – U',
    category: 'alphabet',
    image: '/Dataset_sample/U-samples/0.jpg',
    description: 'Index and middle fingers are together pointing upward, with other fingers curled.',
    steps: [
      'Extend index and middle fingers together',
      'Keep them tightly together',
      'Point upward',
      'Curl remaining fingers'
    ],
    tips: 'Like a peace sign but fingers together.',
    examples: ['U for Umbrella', 'U for Under', 'U for Up']
  },
  {
    id: 'V',
    title: 'ASL Letter – V',
    category: 'alphabet',
    image: '/Dataset_sample/V-samples/0.jpg',
    description: 'Index and middle fingers form a V shape pointing upward, with other fingers curled.',
    steps: [
      'Extend index and middle fingers',
      'Spread them apart in V shape',
      'Point upward',
      'Curl remaining fingers'
    ],
    tips: 'Classic peace sign or victory sign.',
    examples: ['V for Victory', 'V for Voice', 'V for Very']
  },
  {
    id: 'W',
    title: 'ASL Letter – W',
    category: 'alphabet',
    image: '/Dataset_sample/W-samples/0.jpg',
    description: 'Index, middle, and ring fingers are spread apart pointing upward, with thumb and pinky curled.',
    steps: [
      'Extend three fingers (index, middle, ring)',
      'Spread them apart',
      'Point upward',
      'Curl thumb and pinky'
    ],
    tips: 'Three fingers up for W.',
    examples: ['W for Water', 'W for World', 'W for Wise']
  },
  {
    id: 'X',
    title: 'ASL Letter – X',
    category: 'alphabet',
    image: '/Dataset_sample/X-samples/0.jpg',
    description: 'Index finger is bent in a hook shape, with other fingers curled.',
    steps: [
      'Bend index finger into hook shape',
      'Curl remaining fingers',
      'Keep hook firm',
      'Palm facing forward'
    ],
    tips: 'Like making a hook or curved finger.',
    examples: ['X for X-ray', 'X for Xylophone', 'X marks the spot']
  },
  {
    id: 'Y',
    title: 'ASL Letter – Y',
    category: 'alphabet',
    image: '/Dataset_sample/Y-samples/0.jpg',
    description: 'Thumb and pinky are extended out, while other fingers are curled.',
    steps: [
      'Extend thumb and pinky',
      'Curl middle three fingers',
      'Form "hang loose" gesture',
      'Palm facing forward or to side'
    ],
    tips: 'Like the "hang loose" or "call me" gesture.',
    examples: ['Y for Yellow', 'Y for Yes', 'Y for You']
  }
];

export const numberSigns: SignData[] = [
  {
    id: '0',
    title: 'ASL Number – 0',
    category: 'number',
    image: '/Dataset_sample/0/zero_1.jpg',
    description: 'Form a complete circle with all fingers touching the thumb, similar to the letter O.',
    steps: [
      'Touch all fingertips to thumb',
      'Form a complete circle',
      'Keep fingers curved naturally',
      'Palm facing forward'
    ],
    tips: 'Same as letter O - make a perfect circle.',
    examples: ['0 items', 'Zero degrees', 'Nothing']
  },
  {
    id: '1',
    title: 'ASL Number – 1',
    category: 'number',
    image: '/Dataset_sample/1/one_1.jpg',
    description: 'Raise your index finger with palm facing forward. Other fingers are closed in a fist.',
    steps: [
      'Make a closed fist',
      'Extend only your index finger upward',
      'Keep finger straight',
      'Face palm outward'
    ],
    tips: 'Simple pointing gesture with one finger.',
    examples: ['1 apple', '1 person', 'Number one']
  },
  {
    id: '2',
    title: 'ASL Number – 2',
    category: 'number',
    image: '/Dataset_sample/2/two_1.jpg',
    description: 'Extend index and middle fingers in a V shape with palm facing forward.',
    steps: [
      'Extend index and middle fingers',
      'Spread them slightly apart',
      'Keep other fingers curled',
      'Palm facing forward'
    ],
    tips: 'Like a peace sign or victory sign.',
    examples: ['2 books', '2 people', 'Second place']
  },
  {
    id: '3',
    title: 'ASL Number – 3',
    category: 'number',
    image: '/Dataset_sample/3/three_1.jpg',
    description: 'Extend thumb, index, and middle fingers while keeping ring and pinky curled.',
    steps: [
      'Extend thumb, index, and middle fingers',
      'Spread them apart naturally',
      'Curl ring and pinky fingers',
      'Palm facing forward'
    ],
    tips: 'Three fingers extended and separated.',
    examples: ['3 cups', '3 days', 'Third time']
  },
  {
    id: '4',
    title: 'ASL Number – 4',
    category: 'number',
    image: '/Dataset_sample/4/four_1.jpg',
    description: 'Extend all four fingers together while keeping thumb curled across the palm.',
    steps: [
      'Extend index, middle, ring, and pinky fingers',
      'Keep them together',
      'Tuck thumb across palm',
      'Palm facing forward'
    ],
    tips: 'Four fingers up, thumb tucked in.',
    examples: ['4 corners', '4 seasons', 'Fourth grade']
  },
  {
    id: '5',
    title: 'ASL Number – 5',
    category: 'number',
    image: '/Dataset_sample/5/five_1.jpg',
    description: 'Spread all five fingers apart with palm facing forward, like a natural open hand.',
    steps: [
      'Extend all five fingers',
      'Spread them apart naturally',
      'Keep hand open and relaxed',
      'Palm facing forward'
    ],
    tips: 'Open hand with all fingers spread.',
    examples: ['5 stars', 'High five', 'Fifth month']
  },
  {
    id: '6',
    title: 'ASL Number – 6',
    category: 'number',
    image: '/Dataset_sample/6/six_1.jpg',
    description: 'Touch thumb to pinky while extending the other three fingers upward.',
    steps: [
      'Touch thumb tip to pinky tip',
      'Extend index, middle, and ring fingers',
      'Keep extended fingers together',
      'Palm facing forward'
    ],
    tips: 'Three fingers up with thumb touching pinky.',
    examples: ['6 sides', '6 points', 'Sixth sense']
  },
  {
    id: '7',
    title: 'ASL Number – 7',
    category: 'number',
    image: '/Dataset_sample/7/seven_1.jpg',
    description: 'Touch thumb to ring finger while extending other fingers upward.',
    steps: [
      'Touch thumb tip to ring finger tip',
      'Extend index, middle, and pinky fingers',
      'Keep extended fingers spread',
      'Palm facing forward'
    ],
    tips: 'Three fingers up with thumb touching ring finger.',
    examples: ['7 days', 'Lucky 7', 'Seventh heaven']
  },
  {
    id: '8',
    title: 'ASL Number – 8',
    category: 'number',
    image: '/Dataset_sample/8/eight_1.jpg',
    description: 'Touch thumb to middle finger while extending other fingers upward.',
    steps: [
      'Touch thumb tip to middle finger tip',
      'Extend index, ring, and pinky fingers',
      'Keep extended fingers spread',
      'Palm facing forward'
    ],
    tips: 'Three fingers up with thumb touching middle finger.',
    examples: ['8 legs', 'Figure 8', 'Eighth note']
  },
  {
    id: '9',
    title: 'ASL Number – 9',
    category: 'number',
    image: '/Dataset_sample/9/nine_1.jpg',
    description: 'Touch thumb to index finger while extending all other fingers upward.',
    steps: [
      'Touch thumb tip to index finger tip',
      'Extend middle, ring, and pinky fingers',
      'Keep extended fingers spread',
      'Palm facing forward'
    ],
    tips: 'Four fingers up with thumb touching index.',
    examples: ['9 lives', 'Cloud 9', 'Ninth inning']
  }
];

export const getAllSigns = (): SignData[] => [...alphabetSigns, ...numberSigns];

export const getSignById = (id: string): SignData | undefined => {
  return getAllSigns().find(sign => sign.id === id);
};

export const getSignsByCategory = (category: 'alphabet' | 'number'): SignData[] => {
  return getAllSigns().filter(sign => sign.category === category);
};
