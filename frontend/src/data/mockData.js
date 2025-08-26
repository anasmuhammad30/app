// Mock data for LetsGoMedicine website based on letsgomedicine.com content

export const services = [
  {
    id: 'hair',
    title: 'Lets Go Hair',
    description: 'Redefine Your Look, Reclaim Your Confidence',
    longDescription: 'Address hair loss concerns with effective, discreet treatments to boost confidence and restore your appearance.',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxtZW4lMjBoZWFsdGh8ZW58MHx8fHwxNzU2MjIyMjUyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Hair regrowth',
    price: '$299 consultation',
    quiz: [
      {
        question: 'What type of hair loss are you experiencing?',
        options: ['Receding hairline', 'Crown thinning', 'Overall thinning', 'Patchy hair loss']
      },
      {
        question: 'How long have you been experiencing hair loss?',
        options: ['Less than 1 year', '1-3 years', '3-5 years', 'More than 5 years']
      },
      {
        question: 'Have you tried any hair loss treatments before?',
        options: ['No treatments', 'Over-the-counter products', 'Prescription medications', 'Hair transplant']
      }
    ]
  },
  {
    id: 'sexual-health',
    title: 'Lets Go Sexual Health',
    description: 'Address sexual health concerns with effective, discreet treatments',
    longDescription: 'Boost confidence and satisfaction with proven sexual health treatments.',
    image: 'https://images.unsplash.com/photo-1701428178989-c07178785343?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwwfHx8fDE3NTYyMjIyMzh8MA&ixlib=rb-4.1.0&q=85',
    category: 'Better sex',
    price: '$299 consultation',
    quiz: [
      {
        question: 'How do you want to improve your sex life?',
        options: ['Get hard', 'Last longer', 'Staying hard', 'All of the above']
      },
      {
        question: 'How often do you experience difficulties?',
        options: ['Rarely', 'Sometimes', 'Often', 'Always']
      },
      {
        question: 'Have you tried any treatments before?',
        options: ['No treatments', 'Over-the-counter products', 'Prescription medications', 'Natural supplements']
      }
    ]
  },
  {
    id: 'peptide',
    title: 'Lets Go Peptide',
    description: 'Leverage peptides to support recovery, fat loss, and anti-aging',
    longDescription: 'Support recovery, fat loss, and anti-aging for overall wellness with peptide therapy.',
    image: 'https://images.unsplash.com/photo-1668417421159-e6dacfad76a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxtZWRpY2FsJTIwaGVhbHRofGVufDB8fHx8MTc1NjIyMjIzMHww&ixlib=rb-4.1.0&q=85',
    category: 'Anti-aging',
    price: '$299 consultation',
    quiz: [
      {
        question: 'What are your primary goals with peptide therapy?',
        options: ['Recovery enhancement', 'Fat loss', 'Anti-aging', 'All of the above']
      },
      {
        question: 'What is your current fitness level?',
        options: ['Beginner', 'Intermediate', 'Advanced', 'Professional athlete']
      }
    ]
  },
  {
    id: 'revive',
    title: 'Lets Go Revive',
    description: 'Combat fatigue and restore energy',
    longDescription: 'Combat fatigue and restore energy with treatments designed to revive your vitality.',
    image: 'https://images.unsplash.com/photo-1739289696456-823ef234a417?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx3ZWxsbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwwfHx8fDE3NTYyMjIyMzh8MA&ixlib=rb-4.1.0&q=85',
    category: 'Energy boost',
    price: '$299 consultation',
    quiz: [
      {
        question: 'How would you describe your current energy levels?',
        options: ['Very low', 'Low', 'Moderate', 'Good but could be better']
      },
      {
        question: 'When do you feel most fatigued?',
        options: ['Morning', 'Afternoon', 'Evening', 'All day']
      }
    ]
  },
  {
    id: 'energize',
    title: 'Lets Go Energize',
    description: 'Boost energy, improve focus, and revitalize your body',
    longDescription: 'Boost energy, improve focus, and revitalize your body at the cellular level.',
    image: 'https://images.unsplash.com/photo-1701859079256-4934cd1db51d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHx3ZWxsbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwwfHx8fDE3NTYyMjIyMzh8MA&ixlib=rb-4.1.0&q=85',
    category: 'Energy boost',
    price: '$299 consultation',
    quiz: [
      {
        question: 'What aspect of energy do you want to improve most?',
        options: ['Physical energy', 'Mental focus', 'Overall vitality', 'All of the above']
      }
    ]
  },
  {
    id: 'lean',
    title: 'Lets Go Lean',
    description: 'Achieve fat loss while preserving muscle',
    longDescription: 'Achieve fat loss while preserving muscle, helping you attain a leaner physique.',
    image: 'https://images.unsplash.com/flagged/photo-1597786776169-17549989c2bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxtZW4lMjBoZWFsdGh8ZW58MHx8fHwxNzU2MjIyMjUyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Weight loss',
    price: '$299 consultation',
    quiz: [
      {
        question: 'What is your primary weight loss goal?',
        options: ['Lose 10-20 lbs', 'Lose 20-40 lbs', 'Lose 40+ lbs', 'Build lean muscle']
      },
      {
        question: 'What is your current exercise routine?',
        options: ['No exercise', 'Light exercise', 'Moderate exercise', 'Intense exercise']
      }
    ]
  },
  {
    id: 'alpha',
    title: 'Lets Go Alpha',
    description: 'Enhance strength, energy, and performance',
    longDescription: 'Enhance strength, energy, and performance with this testosterone-boosting program.',
    image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxtZW4lMjBoZWFsdGh8ZW58MHx8fHwxNzU2MjIyMjUyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Hormone replacement',
    price: '$299 consultation',
    quiz: [
      {
        question: 'What symptoms are you experiencing?',
        options: ['Low energy', 'Decreased muscle mass', 'Low libido', 'All of the above']
      },
      {
        question: 'Have you had your testosterone levels tested?',
        options: ['Yes, they are low', 'Yes, they are normal', 'No, but I suspect they are low', 'No, never tested']
      }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Brandon',
    age: 41,
    treatment: 'Lets Go Sexual Health',
    quote: 'I had seen the ads, but I didn\'t expect it to be so easy. The process was smooth, discreet, and professional. The people at LetsGoMedicine actually listened. They made it simple to get what I needed without the awkward conversations or long waits. And most importantly, it worked.',
    image: 'https://images.pexels.com/photos/4266948/pexels-photo-4266948.jpeg'
  },
  {
    id: 2,
    name: 'Chris',
    age: 35,
    treatment: 'Lets Go Alpha',
    quote: 'The treatment has been a game changer. I no longer have to worry about low energy or performance issues. LetsGoMedicine gave me my confidence back.',
    image: 'https://images.pexels.com/photos/7723599/pexels-photo-7723599.jpeg'
  },
  {
    id: 3,
    name: 'Joshua',
    age: 44,
    treatment: 'Lets Go Hair',
    quote: 'Being able to get the help I needed without jumping through hoops or seeing a doctor and wasting all that time on appointments made this process so easy and the outcome was well worth it.',
    image: 'https://images.pexels.com/photos/33607397/pexels-photo-33607397.jpeg'
  },
  {
    id: 4,
    name: 'Bradley',
    age: 46,
    treatment: 'Lets Go Lean',
    quote: 'The process was simple and discreet and the medical team heard my concerns and prescribed the right treatment. My results have been better than ever and my family has no complaints.',
    image: 'https://images.pexels.com/photos/33607400/pexels-photo-33607400.jpeg'
  },
  {
    id: 5,
    name: 'Cody',
    age: 41,
    treatment: 'Lets Go Revive',
    quote: 'The package came quickly, with the whole process taking less than a week. Suffice it to say, LetsGoMedicine was effective! The treatment is discreet and easy to use. Thanks, LetsGoMedicine!',
    image: 'https://images.pexels.com/photos/19007325/pexels-photo-19007325.jpeg'
  }
];

export const features = [
  {
    icon: 'Calendar',
    title: 'Care that fits your schedule',
    description: 'No in-person visits needed. Manage treatment and get ongoing support through our platform.'
  },
  {
    icon: 'UserCheck',
    title: 'Prescribed by licensed providers',
    description: 'Free consultations and ongoing support from licensed providers in all 50 states and DC.'
  },
  {
    icon: 'Award',
    title: 'Clinically proven ingredients',
    description: 'Proven medications and personalized treatments formulated just for you.'
  },
  {
    icon: 'Shield',
    title: 'FDA-regulated pharmacies',
    description: 'Medication filled by U.S.-based pharmacies, with free shipping to your door.'
  }
];

export const processSteps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'To get started, complete the online form with your personal and medical details, and then pay the initial consultation fee of $299.'
  },
  {
    number: '02',
    title: 'Customized Plan',
    description: 'Based on your needs, we develop a personalized treatment plan tailored to your objectives.'
  },
  {
    number: '03',
    title: 'Advanced Treatment',
    description: 'Receive your treatment using the latest medical techniques for effective results.'
  },
  {
    number: '04',
    title: 'Follow-Up and Support',
    description: 'Benefit from ongoing support and follow-up to ensure continued success and optimal health.'
  }
];

export const faqs = [
  {
    question: 'How to get started?',
    answer: 'To begin, please complete the online form with your personal and medical information and pay the $299 consultation fee. Once submitted, a licensed professional will review your health information during your telehealth appointment, guiding you on the next steps for your personalized treatment plan.'
  },
  {
    question: 'How long does it take to see results?',
    answer: 'Results can vary depending on the treatment and individual factors. Some patients begin to notice improvements within a few weeks, while others may take a couple of months to experience the full benefits. Your practitioner will provide guidance on what to expect based on your specific treatment plan.'
  },
  {
    question: 'Is the consultation confidential?',
    answer: 'Absolutely. We prioritize your privacy and confidentiality. All consultations and treatment records are securely maintained and are only accessible to authorized personnel, ensuring that your information is protected.'
  },
  {
    question: 'How do I know which treatment is right for me?',
    answer: 'During your initial consultation, our healthcare team will assess your health history, symptoms, and goals. Based on this evaluation, we\'ll recommend the most suitable treatment plan tailored to your needs.'
  },
  {
    question: 'What treatments does Lets Go Med offer?',
    answer: 'LetsGoMed offers a range of men\'s health treatments, including testosterone replacement therapy (TRT), vitality enhancement, sexual health solutions, and specialized programs such as Lets Go Alpha, Lets Go Lean, Lets Go Revive, Lets Go Energize, Lets Go Peptide, and Lets Go Sexual Health. Each program is designed to target specific health goals and enhance overall well-being.'
  }
];

export const trustIndicators = [
  'Trusted by thousands of men',
  'Free & discreet shipping on all prescriptions',
  'Affordable pricing with no hidden fees',
  'FDA-regulated pharmacies',
  '100% online process',
  'Unlimited provider messaging',
  'US-Sourced ingredients'
];