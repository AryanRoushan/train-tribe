export const muscles = [
  { id: 'chest', name: 'Chest' },
  { id: 'back', name: 'Back' },
  { id: 'shoulders', name: 'Shoulders' },
  { id: 'biceps', name: 'Biceps' },
  { id: 'triceps', name: 'Triceps' },
  { id: 'legs', name: 'Legs (Quads & Hams)' },
  { id: 'core', name: 'Core & Abs' }
];

export const exercises = [
  // CHEST
  {
    id: 'bench-press',
    muscleId: 'chest',
    name: 'Barbell Bench Press',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3-4 sets of 8-10 reps',
    steps: [
      'Lie flat on the bench, with your eyes directly under the bar.',
      'Grip the bar slightly wider than shoulder-width apart.',
      'Unrack the bar and lower it slowly to your mid-chest.',
      'Press the bar back up explosively to the starting position.'
    ],
    posture: [
      'Keep your feet planted firmly on the ground.',
      'Maintain a slight natural arch in your lower back.',
      'Retract your scapula (pinch shoulder blades together).'
    ],
    mistakes: [
      'Flaring elbows out to 90 degrees (keep them tucked at ~45 degrees).',
      'Bouncing the bar off your chest.',
      'Lifting your glutes off the bench.'
    ],
    breathing: 'Inhale as you lower the bar. Exhale forcefully as you press the bar up.'
  },
  {
    id: 'machine-chest-press',
    muscleId: 'chest',
    name: 'Machine Chest Press',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 10-15 reps',
    steps: [
      'Adjust the seat so the handles align with your mid-chest.',
      'Grip the handles and push forward until your arms are fully extended.',
      'Slowly return to the starting position without letting the weight stack touch.'
    ],
    posture: [
      'Keep your back flat against the pad.',
      'Keep your chest up and shoulders down.'
    ],
    mistakes: [
      'Rolling shoulders forward at the end of the press.',
      'Using momentum instead of controlled movement.'
    ],
    breathing: 'Inhale as the handles come towards you. Exhale as you push away.'
  },
  {
    id: 'push-up',
    muscleId: 'chest',
    name: 'Standard Push-up',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets to failure (or 15-20 reps)',
    steps: [
      'Start in a high plank position with hands slightly wider than shoulders.',
      'Lower your body until your chest nearly touches the floor.',
      'Push yourself back up to the starting position.'
    ],
    posture: [
      'Keep your body in a straight line from head to heels.',
      'Engage your core and squeeze your glutes.',
      'Keep your head in a neutral position.'
    ],
    mistakes: [
      'Sagging your hips or raising your glutes too high.',
      'Flaring your elbows out completely.',
      'Only doing half reps (not going low enough).'
    ],
    breathing: 'Inhale as you lower down. Exhale as you push up.'
  },

  // BACK
  {
    id: 'lat-pulldown',
    muscleId: 'back',
    name: 'Lat Pulldown Machine',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '4 sets of 10-12 reps',
    steps: [
      'Sit down and adjust the knee pad so you are locked in.',
      'Grab the bar with a wide overhand grip.',
      'Pull the bar down towards your upper chest.',
      'Slowly extend your arms back to the starting position.'
    ],
    posture: [
      'Lean back slightly (about 15 degrees).',
      'Keep your chest lifted and pull with your elbows.'
    ],
    mistakes: [
      'Using body momentum to yank the weight down.',
      'Pulling the bar behind the neck (can cause shoulder impingement).'
    ],
    breathing: 'Inhale as the bar goes up. Exhale as you pull the bar down.'
  },
  {
    id: 'barbell-row',
    muscleId: 'back',
    name: 'Bent-Over Barbell Row',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 8-10 reps',
    steps: [
      'Stand over the bar and bend at the hips, keeping your back straight.',
      'Grab the bar with an overhand grip.',
      'Pull the bar up to your lower ribcage.',
      'Lower the bar back down with control.'
    ],
    posture: [
      'Keep your spine neutral and your core braced.',
      'Bend your knees slightly for stability.'
    ],
    mistakes: [
      'Rounding the lower back.',
      'Standing too upright (turns it into a shrug).'
    ],
    breathing: 'Inhale at the bottom. Exhale as you row the weight up.'
  },
  {
    id: 'pull-up',
    muscleId: 'back',
    name: 'Pull-up',
    environments: ['gym', 'home'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets to failure',
    steps: [
      'Grab the bar with an overhand grip, slightly wider than shoulder width.',
      'Pull yourself up until your chin clears the bar.',
      'Lower yourself back down with control.'
    ],
    posture: [
      'Keep your chest up and pull with your elbows.',
      'Engage your lats and core.'
    ],
    mistakes: [
      'Using momentum to swing up.',
      'Not going through the full range of motion.'
    ],
    breathing: 'Inhale at the bottom. Exhale as you pull yourself up.'
  },

  // SHOULDERS
  {
    id: 'dumbbell-shoulder-press',
    muscleId: 'shoulders',
    name: 'Dumbbell Overhead Press',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 8-12 reps',
    steps: [
      'Sit on a bench with back support, holding a dumbbell in each hand at shoulder height.',
      'Press the dumbbells overhead until your arms are fully extended.',
      'Slowly lower the dumbbells back to shoulder height.'
    ],
    posture: [
      'Keep your feet flat on the floor.',
      'Keep your back pressed against the pad.'
    ],
    mistakes: [
      'Arching the lower back excessively.',
      'Clashing the dumbbells together at the top.'
    ],
    breathing: 'Inhale as you lower the weights. Exhale as you press up.'
  },
  {
    id: 'cable-lateral-raise',
    muscleId: 'shoulders',
    name: 'Cable Lateral Raise',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '4 sets of 12-15 reps',
    steps: [
      'Stand next to a low cable pulley and grab the handle with the opposite hand.',
      'Raise your arm out to the side until it is parallel with the floor.',
      'Slowly lower the handle back down.'
    ],
    posture: [
      'Keep a slight bend in your elbow.',
      'Maintain an upright posture.'
    ],
    mistakes: [
      'Using momentum by swinging your torso.',
      'Lifting the handle higher than your shoulder.'
    ],
    breathing: 'Inhale as you lower the weight. Exhale as you raise the arm.'
  },
  {
    id: 'pike-push-up',
    muscleId: 'shoulders',
    name: 'Pike Push-up',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets of 10-15 reps',
    steps: [
      'Start in a push-up position, then walk your feet towards your hands so your body forms an inverted V.',
      'Lower your head towards the floor by bending your elbows.',
      'Push back up to the inverted V position.'
    ],
    posture: [
      'Keep your legs straight and hips high.',
      'Look towards your toes to keep your spine neutral.'
    ],
    mistakes: [
      'Letting your elbows flare out wide.',
      'Dropping your hips (turns it into a regular push-up).'
    ],
    breathing: 'Inhale as you lower down. Exhale as you push up.'
  },

  // BICEPS
  {
    id: 'barbell-curl',
    muscleId: 'biceps',
    name: 'Barbell Bicep Curl',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 10-12 reps',
    steps: [
      'Stand upright holding a barbell with an underhand grip.',
      'Curl the bar up towards your chest, keeping your elbows locked at your sides.',
      'Slowly lower the bar back to the starting position.'
    ],
    posture: [
      'Keep your chest up and shoulders back.',
      'Brace your core to prevent swinging.'
    ],
    mistakes: [
      'Using momentum by swinging your lower back.',
      'Letting the elbows drift forward.'
    ],
    breathing: 'Inhale as you lower the bar. Exhale as you curl the bar up.'
  },
  {
    id: 'machine-preacher-curl',
    muscleId: 'biceps',
    name: 'Machine Preacher Curl',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 12-15 reps',
    steps: [
      'Adjust the seat so your armpits rest comfortably on the pad.',
      'Grab the handles and curl the weight up.',
      'Slowly extend your arms back down until they are almost fully straight.'
    ],
    posture: [
      'Keep your triceps flat against the pad at all times.',
      'Keep your wrists neutral.'
    ],
    mistakes: [
      'Hyperextending the elbows at the bottom of the movement.',
      'Lifting your chest off the pad.'
    ],
    breathing: 'Inhale as you extend your arms. Exhale as you curl the weight.'
  },
  {
    id: 'band-curl',
    muscleId: 'biceps',
    name: 'Resistance Band Curl',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '4 sets of 15-20 reps',
    steps: [
      'Step on the middle of a resistance band and grab the handles.',
      'Curl your hands towards your shoulders.',
      'Slowly lower your hands back down.'
    ],
    posture: [
      'Keep your elbows tucked into your sides.',
      'Stand tall and engage your core.'
    ],
    mistakes: [
      'Rushing the eccentric (lowering) phase.',
      'Letting the band snap your arms back down.'
    ],
    breathing: 'Inhale as you lower the handles. Exhale as you curl them up.'
  },

  // TRICEPS
  {
    id: 'tricep-pushdown',
    muscleId: 'triceps',
    name: 'Tricep Rope Pushdown',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '4 sets of 12-15 reps',
    steps: [
      'Attach a rope to a high cable pulley.',
      'Grab the rope and pull it down until your elbows are locked at your sides at 90 degrees.',
      'Push the rope down until your arms are fully extended, spreading the rope at the bottom.',
      'Slowly return to the 90-degree position.'
    ],
    posture: [
      'Keep your chest up and lean slightly forward.',
      'Keep your elbows glued to your sides.'
    ],
    mistakes: [
      'Letting your elbows travel up towards your chest.',
      'Using your shoulders to push the weight down.'
    ],
    breathing: 'Inhale as the rope comes up. Exhale as you push it down.'
  },
  {
    id: 'overhead-cable-extension',
    muscleId: 'triceps',
    name: 'Overhead Cable Extension',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 10-12 reps',
    steps: [
      'Attach a rope to a high pulley. Turn your back to the machine and grab the rope behind your head.',
      'Step forward to create tension.',
      'Extend your arms straight out in front of you.',
      'Slowly let the rope pull your hands back behind your head.'
    ],
    posture: [
      'Keep your elbows pointing straight ahead, not flaring out.',
      'Brace your core to maintain balance.'
    ],
    mistakes: [
      'Moving your elbows excessively during the movement.',
      'Arching your lower back.'
    ],
    breathing: 'Inhale as your hands go behind your head. Exhale as you extend your arms.'
  },
  {
    id: 'bench-dips',
    muscleId: 'triceps',
    name: 'Bench Dips',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets of 12-15 reps',
    steps: [
      'Sit on the edge of a bench or chair with your hands next to your hips.',
      'Walk your feet out and slide your glutes off the bench.',
      'Lower your body by bending your elbows until they are at a 90-degree angle.',
      'Push yourself back up to the starting position.'
    ],
    posture: [
      'Keep your back close to the bench.',
      'Keep your chest open and shoulders down.'
    ],
    mistakes: [
      'Letting your shoulders roll forward (can cause injury).',
      'Flaring your elbows out to the sides.'
    ],
    breathing: 'Inhale as you lower your body. Exhale as you push up.'
  },

  // LEGS
  {
    id: 'barbell-squat',
    muscleId: 'legs',
    name: 'Barbell Squat',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '4 sets of 6-8 reps',
    steps: [
      'Rest the barbell securely across your upper back/traps.',
      'Step back, place feet shoulder-width apart, and point toes slightly out.',
      'Push your hips back and bend your knees to lower your body as if sitting in a chair.',
      'Drive through your heels to stand back up.'
    ],
    posture: [
      'Keep your chest up and lower back neutral.',
      'Ensure your knees track over your toes.'
    ],
    mistakes: [
      'Letting your knees cave inward.',
      'Rounding your lower back (butt wink) at the bottom.',
      'Lifting your heels off the ground.'
    ],
    breathing: 'Deep inhale at the top, hold your breath (brace core) as you lower, and exhale as you push up.'
  },
  {
    id: 'leg-press',
    muscleId: 'legs',
    name: 'Leg Press Machine',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 10-15 reps',
    steps: [
      'Sit in the leg press machine and place your feet shoulder-width apart on the sled.',
      'Unlatch the safety and slowly lower the weight until your knees are at 90 degrees.',
      'Press the weight back up.'
    ],
    posture: [
      'Keep your lower back and glutes pressed firmly against the pad.',
      'Grip the handles tightly for stability.'
    ],
    mistakes: [
      'Locking out your knees aggressively at the top.',
      'Lowering the weight too far so your lower back rounds off the pad.'
    ],
    breathing: 'Inhale as you lower the weight. Exhale as you press it up.'
  },
  {
    id: 'bodyweight-lunges',
    muscleId: 'legs',
    name: 'Bodyweight Lunges',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets of 12-15 reps per leg',
    steps: [
      'Stand tall with your feet together.',
      'Take a large step forward with one leg and lower your hips until both knees are bent at a 90-degree angle.',
      'Push off your front foot to return to the starting position.'
    ],
    posture: [
      'Keep your torso upright and chest up.',
      'Ensure your front knee does not collapse inward.'
    ],
    mistakes: [
      'Taking too small of a step, putting excessive pressure on the knee.',
      'Letting the back knee slam into the ground.'
    ],
    breathing: 'Inhale as you step forward and lower down. Exhale as you push back up.'
  },

  // CORE
  {
    id: 'cable-crunch',
    muscleId: 'core',
    name: 'Cable Crunch',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 15-20 reps',
    steps: [
      'Attach a rope to a high pulley. Kneel below the pulley and grab the rope behind your head.',
      'Crunch your torso downward, bringing your elbows towards your thighs.',
      'Slowly return to the starting position, maintaining tension on the abs.'
    ],
    posture: [
      'Keep your hips stationary; only your torso should bend.',
      'Round your upper back to fully contract the abs.'
    ],
    mistakes: [
      'Using your arms to pull the weight instead of your abs.',
      'Moving your hips back and forth.'
    ],
    breathing: 'Inhale as you extend up. Exhale completely as you crunch down.'
  },
  {
    id: 'hanging-leg-raise',
    muscleId: 'core',
    name: 'Hanging Leg Raise',
    environments: ['gym'],
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0',
    sets: '3 sets of 10-15 reps',
    steps: [
      'Hang from a pull-up bar with an overhand grip.',
      'Keeping your legs straight (or knees bent for easier version), raise your legs until they are parallel to the floor.',
      'Slowly lower them back down.'
    ],
    posture: [
      'Engage your lats to prevent swinging.',
      'Focus on tilting your pelvis up at the top.'
    ],
    mistakes: [
      'Swinging excessively to gain momentum.',
      'Dropping the legs too fast on the way down.'
    ],
    breathing: 'Inhale at the bottom. Exhale as you raise your legs.'
  },
  {
    id: 'plank',
    muscleId: 'core',
    name: 'Plank',
    environments: ['home', 'gym'],
    videoUrl: 'https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0',
    sets: '3 sets of 45-60 seconds',
    steps: [
      'Place your forearms on the floor, elbows directly underneath your shoulders.',
      'Extend your legs back so you are balanced on your toes and forearms.',
      'Hold this position, keeping your body perfectly straight.'
    ],
    posture: [
      'Squeeze your glutes and brace your core tightly.',
      'Keep your neck neutral by looking at the floor slightly ahead of your hands.'
    ],
    mistakes: [
      'Letting your hips sag toward the floor.',
      'Piking your hips up into the air.',
      'Forgetting to breathe.'
    ],
    breathing: 'Breathe normally and continuously throughout the hold.'
  }
];
