import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Hammer, Lock, ShieldCheck, RotateCcw, Trophy, BookOpen, Timer, Dumbbell, Microscope } from "lucide-react";

const subjects = [
  {
    id: "pe",
    title: "PE",
    icon: Dumbbell,
    description: "GCSE PE — body systems, training, injury prevention and sports psychology.",
    topics: [
      {
        id: "pe-skeletal-structure",
        title: "Structure and Function of the Skeleton",
        level: "Foundation Forge",
        status: "Forged — 8/10",
        notes: [
          "The skeleton gives the body support and structure.",
          "It protects vital organs, for example the skull protects the brain and the ribs protect the heart and lungs.",
          "Bones help movement because muscles pull on bones.",
          "Bone marrow produces blood cells.",
          "Bones store minerals such as calcium and phosphorus."
        ],
        questions: [
          {
            q: "Which organ does the skull protect?",
            options: ["Brain", "Heart", "Lungs", "Stomach"],
            answer: "Brain"
          },
          {
            q: "Which one is a function of the skeleton?",
            options: ["Support", "Digestion", "Breathing", "Cooling the body"],
            answer: "Support"
          },
          {
            q: "Where are blood cells produced?",
            options: ["Bone marrow", "Cartilage", "Tendons", "Ligaments"],
            answer: "Bone marrow"
          }
        ]
      },
      {
        id: "pe-synovial-structure",
        title: "Structure of a Synovial Joint",
        level: "Foundation Forge",
        status: "In progress",
        notes: [
          "A synovial joint is a freely movable joint containing synovial fluid.",
          "Cartilage covers the ends of bones and reduces friction while absorbing shock.",
          "Synovial fluid lubricates the joint and reduces friction.",
          "The synovial membrane produces synovial fluid.",
          "Ligaments connect bone to bone and stabilise the joint. Tendons connect muscle to bone."
        ],
        questions: [
          {
            q: "What does synovial fluid do?",
            options: ["Lubricates the joint", "Connects bone to bone", "Produces blood cells", "Absorbs oxygen"],
            answer: "Lubricates the joint"
          },
          {
            q: "What connects bone to bone?",
            options: ["Ligaments", "Tendons", "Cartilage", "Muscles"],
            answer: "Ligaments"
          },
          {
            q: "What mainly absorbs shock in a synovial joint?",
            options: ["Cartilage", "Synovial fluid", "Bone marrow", "Ligament"],
            answer: "Cartilage"
          }
        ]
      },
      {
        id: "pe-types-synovial-joint",
        title: "Types of Synovial Joint",
        level: "Steel Forge",
        status: "Not forged",
        notes: [
          "Different synovial joints allow different types of movement.",
          "A hinge joint mainly allows movement backwards and forwards, for example the knee and elbow.",
          "A ball and socket joint allows movement in many directions, for example the hip and shoulder.",
          "A pivot joint allows rotation, for example the neck.",
          "A condyloid joint allows movement in two planes, for example the wrist."
        ],
        questions: [
          {
            q: "Which type of joint is the knee?",
            options: ["Hinge", "Ball and socket", "Pivot", "Fixed"],
            answer: "Hinge"
          },
          {
            q: "Which type of joint is the shoulder?",
            options: ["Ball and socket", "Hinge", "Pivot", "Gliding"],
            answer: "Ball and socket"
          },
          {
            q: "Which joint type mainly allows rotation?",
            options: ["Pivot", "Hinge", "Saddle", "Fixed"],
            answer: "Pivot"
          }
        ]
      },
      {
        id: "pe-ranges-of-movement",
        title: "Ranges of Movement Allowed by Joints",
        level: "Steel Forge",
        status: "Not forged",
        notes: [
          "Flexion means decreasing the angle at a joint, for example bending the elbow.",
          "Extension means increasing the angle at a joint, for example straightening the knee.",
          "Abduction means moving a limb away from the midline of the body.",
          "Adduction means moving a limb back towards the midline of the body.",
          "Rotation is turning around an axis. Circumduction is a circular movement."
        ],
        questions: [
          {
            q: "What is flexion?",
            options: ["Decreasing the angle at a joint", "Moving away from the body", "Turning around an axis", "Increasing the angle at a joint"],
            answer: "Decreasing the angle at a joint"
          },
          {
            q: "What is abduction?",
            options: ["Movement away from the midline", "Movement towards the midline", "Bending a joint", "Straightening a joint"],
            answer: "Movement away from the midline"
          },
          {
            q: "What is circumduction?",
            options: ["Circular movement", "Straightening", "Bending", "Moving towards the body"],
            answer: "Circular movement"
          }
        ]
      },
      {
        id: "pe-muscular-location",
        title: "Location of Muscles",
        level: "Iron Forge",
        status: "Not forged",
        notes: [
          "The biceps are found at the front of the upper arm.",
          "The triceps are found at the back of the upper arm.",
          "The quadriceps are found at the front of the thigh.",
          "The hamstrings are found at the back of the thigh.",
          "The gastrocnemius is the main calf muscle."
        ],
        questions: [
          {
            q: "Where are the quadriceps found?",
            options: ["Front of the thigh", "Back of the thigh", "Chest", "Back of the upper arm"],
            answer: "Front of the thigh"
          },
          {
            q: "Which muscle is found at the back of the upper arm?",
            options: ["Triceps", "Biceps", "Deltoid", "Pectorals"],
            answer: "Triceps"
          },
          {
            q: "Which muscle is commonly called the calf muscle?",
            options: ["Gastrocnemius", "Hamstrings", "Latissimus dorsi", "Abdominals"],
            answer: "Gastrocnemius"
          }
        ]
      },
      {
        id: "pe-muscles-movement",
        title: "Roles of Muscles in Movement",
        level: "Iron Forge",
        status: "Not forged",
        notes: [
          "Muscles work in antagonistic pairs because muscles can only pull, not push.",
          "The agonist is the muscle that contracts to create movement.",
          "The antagonist relaxes to allow the movement to happen.",
          "The fixator stabilises the body while movement takes place.",
          "For elbow flexion, the biceps are the agonist and the triceps are the antagonist."
        ],
        questions: [
          {
            q: "What is the agonist?",
            options: ["The muscle that contracts", "The muscle that relaxes", "The bone that moves", "The joint capsule"],
            answer: "The muscle that contracts"
          },
          {
            q: "Why do muscles work in pairs?",
            options: ["Muscles can only pull", "Muscles can only push", "Bones can contract", "Ligaments create movement"],
            answer: "Muscles can only pull"
          },
          {
            q: "During elbow flexion, which muscle is the agonist?",
            options: ["Biceps", "Triceps", "Quadriceps", "Hamstrings"],
            answer: "Biceps"
          }
        ]
      },
      {
        id: "pe-cardiovascular-system",
        title: "Cardiovascular System",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "The cardiovascular system includes the heart, blood and blood vessels.",
          "The heart pumps blood around the body.",
          "Arteries carry blood away from the heart.",
          "Veins carry blood back to the heart.",
          "Capillaries allow gas exchange between the blood and muscles."
        ],
        questions: [
          {
            q: "What does the heart do?",
            options: ["Pumps blood", "Produces oxygen", "Stores calcium", "Protects the brain"],
            answer: "Pumps blood"
          },
          {
            q: "What do arteries do?",
            options: ["Carry blood away from the heart", "Carry blood to the heart", "Join bone to bone", "Lubricate joints"],
            answer: "Carry blood away from the heart"
          },
          {
            q: "Where does gas exchange happen?",
            options: ["Capillaries", "Ligaments", "Tendons", "Cartilage"],
            answer: "Capillaries"
          }
        ]
      },
      {
        id: "pe-respiratory-system",
        title: "Respiratory System",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "The respiratory system brings oxygen into the body and removes carbon dioxide.",
          "Air travels through the trachea, bronchi, bronchioles and into the alveoli.",
          "The alveoli are where gaseous exchange takes place.",
          "Oxygen diffuses into the blood and carbon dioxide diffuses out of the blood.",
          "During exercise, breathing rate increases to supply more oxygen to working muscles."
        ],
        questions: [
          {
            q: "Where does gaseous exchange happen?",
            options: ["Alveoli", "Trachea", "Ribs", "Heart"],
            answer: "Alveoli"
          },
          {
            q: "Which gas is removed from the body during breathing out?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            answer: "Carbon dioxide"
          },
          {
            q: "Why does breathing rate increase during exercise?",
            options: ["To supply more oxygen", "To reduce movement", "To cool the bones", "To stop blood flow"],
            answer: "To supply more oxygen"
          }
        ]
      },
      {
        id: "pe-aerobic-anaerobic",
        title: "Aerobic and Anaerobic Exercise",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "Aerobic exercise uses oxygen to release energy.",
          "Anaerobic exercise releases energy without enough oxygen.",
          "Aerobic exercise is usually lower intensity and longer duration.",
          "Anaerobic exercise is usually higher intensity and shorter duration.",
          "Anaerobic exercise can cause lactic acid build-up."
        ],
        questions: [
          {
            q: "Which type of exercise uses oxygen?",
            options: ["Aerobic", "Anaerobic", "Static", "Passive"],
            answer: "Aerobic"
          },
          {
            q: "Which type of exercise is usually high intensity and short duration?",
            options: ["Anaerobic", "Aerobic", "Cool down", "Flexibility"],
            answer: "Anaerobic"
          },
          {
            q: "What can build up during anaerobic exercise?",
            options: ["Lactic acid", "Synovial fluid", "Cartilage", "Calcium only"],
            answer: "Lactic acid"
          }
        ]
      },
      {
        id: "pe-short-term-effects",
        title: "Short-Term Effects of Exercise",
        level: "Silver Forge",
        status: "Not forged",
        notes: [
          "Heart rate increases to pump more blood to working muscles.",
          "Breathing rate increases to take in more oxygen and remove more carbon dioxide.",
          "Body temperature increases because muscles produce heat.",
          "Sweating increases to help cool the body down.",
          "Muscle fatigue can occur after repeated contractions."
        ],
        questions: [
          {
            q: "What happens to heart rate during exercise?",
            options: ["It increases", "It stops", "It always decreases", "It has no change"],
            answer: "It increases"
          },
          {
            q: "Why does breathing rate increase?",
            options: ["To get more oxygen in", "To make bones stronger instantly", "To reduce blood flow", "To stop sweating"],
            answer: "To get more oxygen in"
          },
          {
            q: "Why does sweating increase?",
            options: ["To cool the body", "To lubricate joints", "To produce blood cells", "To strengthen ligaments"],
            answer: "To cool the body"
          }
        ]
      },
      {
        id: "pe-long-term-effects",
        title: "Long-Term Effects of Exercise",
        level: "Silver Forge",
        status: "Not forged",
        notes: [
          "Regular training can make the heart stronger.",
          "Resting heart rate can decrease after endurance training.",
          "Muscles can increase in size and strength after resistance training.",
          "Bones can become stronger due to weight-bearing exercise.",
          "Flexibility and muscular endurance can improve with suitable training."
        ],
        questions: [
          {
            q: "What can happen to resting heart rate after endurance training?",
            options: ["It can decrease", "It must increase", "It disappears", "It becomes random"],
            answer: "It can decrease"
          },
          {
            q: "Which training type can increase muscle size and strength?",
            options: ["Resistance training", "Only stretching", "Only sleeping", "Only warming up"],
            answer: "Resistance training"
          },
          {
            q: "Weight-bearing exercise can help strengthen what?",
            options: ["Bones", "Synovial fluid", "Airways only", "Skin only"],
            answer: "Bones"
          }
        ]
      },
      {
        id: "pe-components-fitness",
        title: "Components of Fitness and Fitness Testing",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "Fitness components include speed, strength, power, agility, flexibility, balance, coordination and cardiovascular endurance.",
          "The bleep test measures cardiovascular endurance.",
          "The 30m sprint test measures speed.",
          "The vertical jump test measures power.",
          "The sit and reach test measures flexibility."
        ],
        questions: [
          {
            q: "What does the bleep test measure?",
            options: ["Cardiovascular endurance", "Flexibility", "Power", "Agility"],
            answer: "Cardiovascular endurance"
          },
          {
            q: "What does the vertical jump test measure?",
            options: ["Power", "Speed", "Balance", "Reaction time"],
            answer: "Power"
          },
          {
            q: "What does the sit and reach test measure?",
            options: ["Flexibility", "Strength", "Speed", "Coordination"],
            answer: "Flexibility"
          }
        ]
      },
      {
        id: "pe-spor-fitt",
        title: "Principles of Training: SPOR and FITT",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "SPOR stands for Specificity, Progressive overload, Overload and Reversibility.",
          "Specificity means training should match the sport or fitness goal.",
          "Progressive overload means gradually increasing training difficulty.",
          "Reversibility means fitness can be lost if training stops.",
          "FITT stands for Frequency, Intensity, Time and Type."
        ],
        questions: [
          {
            q: "What does specificity mean?",
            options: ["Training matches the goal", "Training gets easier", "Training stops", "Training is random"],
            answer: "Training matches the goal"
          },
          {
            q: "What does reversibility mean?",
            options: ["Fitness can be lost if training stops", "Fitness always stays forever", "Training only affects bones", "Intensity never changes"],
            answer: "Fitness can be lost if training stops"
          },
          {
            q: "What does FITT stand for?",
            options: ["Frequency, Intensity, Time, Type", "Force, Impact, Tension, Tempo", "Flexion, Injury, Tendon, Training", "Fast, Intense, Tough, Timed"],
            answer: "Frequency, Intensity, Time, Type"
          }
        ]
      },
      {
        id: "pe-optimising-training",
        title: "Optimising Training",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "Training should be matched to the performer and their sport.",
          "Training should be challenging enough to improve fitness but not so hard that it causes injury.",
          "Rest and recovery allow adaptations to happen.",
          "Training programmes should include progression over time.",
          "Monitoring performance helps show whether training is working."
        ],
        questions: [
          {
            q: "Why is rest important?",
            options: ["It allows recovery and adaptation", "It stops all progress", "It replaces training", "It removes oxygen"],
            answer: "It allows recovery and adaptation"
          },
          {
            q: "Why should training include progression?",
            options: ["To keep improving", "To make it easier forever", "To avoid all movement", "To stop overload"],
            answer: "To keep improving"
          },
          {
            q: "What should training be matched to?",
            options: ["The performer and sport", "A random plan", "Only the weather", "Only the equipment"],
            answer: "The performer and sport"
          }
        ]
      },
      {
        id: "pe-warm-up-cool-down",
        title: "Warm Up and Cool Down",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "A warm up prepares the body for exercise.",
          "A warm up increases heart rate, breathing rate and muscle temperature.",
          "A cool down helps the body return gradually to resting state.",
          "A cool down can include low-intensity movement and stretching.",
          "Warming up can reduce injury risk and improve performance readiness."
        ],
        questions: [
          {
            q: "What does a warm up do?",
            options: ["Prepares the body for exercise", "Stops blood flow", "Lowers muscle temperature", "Removes the need for training"],
            answer: "Prepares the body for exercise"
          },
          {
            q: "What does a cool down help with?",
            options: ["Returning the body to resting state", "Making the heart stop", "Instantly building muscle", "Preventing breathing"],
            answer: "Returning the body to resting state"
          },
          {
            q: "Which one can be part of a cool down?",
            options: ["Low-intensity movement", "Maximum sprinting only", "Heavy lifting only", "No movement at all"],
            answer: "Low-intensity movement"
          }
        ]
      },
      {
        id: "pe-injury-prevention",
        title: "Prevention of Injury",
        level: "Platinum Forge",
        status: "Not forged",
        notes: [
          "Injury prevention includes using correct technique, suitable equipment and appropriate clothing.",
          "A warm up can prepare muscles and joints for exercise.",
          "Following the rules helps keep performers safe.",
          "Training should match the performer’s ability level.",
          "Rest and recovery reduce the risk of overuse injuries."
        ],
        questions: [
          {
            q: "Which one helps prevent injury?",
            options: ["Correct technique", "Ignoring rules", "Skipping warm ups always", "Using broken equipment"],
            answer: "Correct technique"
          },
          {
            q: "Why is rest important for injury prevention?",
            options: ["It reduces overuse risk", "It causes injuries", "It removes fitness instantly", "It stops recovery"],
            answer: "It reduces overuse risk"
          },
          {
            q: "Why should equipment be suitable?",
            options: ["To keep performers safe", "To make sport harder for no reason", "To reduce movement", "To avoid rules"],
            answer: "To keep performers safe"
          }
        ]
      },
      {
        id: "pe-risk-assessment",
        title: "Risk Assessment",
        level: "Platinum Forge",
        status: "Not forged",
        notes: [
          "A risk assessment identifies possible hazards before physical activity.",
          "Hazards can include unsafe surfaces, poor weather, faulty equipment or overcrowding.",
          "The risk level depends on how likely harm is and how serious it could be.",
          "Control measures reduce the chance of injury.",
          "Risk assessments help activities take place safely."
        ],
        questions: [
          {
            q: "What does a risk assessment identify?",
            options: ["Hazards", "Only winners", "Only muscles", "Only heart rate"],
            answer: "Hazards"
          },
          {
            q: "Which one could be a hazard?",
            options: ["Faulty equipment", "Correct technique", "Good warm up", "Clear space"],
            answer: "Faulty equipment"
          },
          {
            q: "What do control measures do?",
            options: ["Reduce risk", "Increase danger", "Remove rules", "Stop all sport forever"],
            answer: "Reduce risk"
          }
        ]
      },
      {
        id: "pe-facep",
        title: "Characteristics of Skilful Movement: FACEP",
        level: "Master Forge",
        status: "Not forged",
        notes: [
          "FACEP stands for Fluent, Aesthetic, Consistent, Efficient and Predetermined.",
          "Fluent means the movement flows smoothly.",
          "Aesthetic means the movement looks controlled and pleasing.",
          "Consistent means the performer can repeat the skill successfully.",
          "Efficient means the movement uses the least wasted energy. Predetermined means the action has a clear goal."
        ],
        questions: [
          {
            q: "What does the F in FACEP stand for?",
            options: ["Fluent", "Fast", "Force", "Fitness"],
            answer: "Fluent"
          },
          {
            q: "What does efficient mean in skilled movement?",
            options: ["Minimal wasted energy", "Maximum wasted energy", "Random movement", "No goal"],
            answer: "Minimal wasted energy"
          },
          {
            q: "What does consistent mean?",
            options: ["Repeated successfully", "Always accidental", "Only done once", "Completely random"],
            answer: "Repeated successfully"
          }
        ]
      },
      {
        id: "pe-classification-skills",
        title: "Classification of Skills",
        level: "Master Forge",
        status: "Not forged",
        notes: [
          "Skills can be classified on continua.",
          "An open skill is affected by the environment, for example a tackle in rugby.",
          "A closed skill is performed in a stable environment, for example a free throw in basketball.",
          "A basic skill is simple and requires little information processing.",
          "A complex skill is difficult and requires lots of decision making."
        ],
        questions: [
          {
            q: "What is an open skill?",
            options: ["A skill affected by the environment", "A skill in a stable environment", "A skill with no decisions", "A skill that cannot improve"],
            answer: "A skill affected by the environment"
          },
          {
            q: "What is a closed skill?",
            options: ["A skill in a stable environment", "A skill affected by opponents", "A skill with no technique", "A skill that is always random"],
            answer: "A skill in a stable environment"
          },
          {
            q: "Which one is more complex?",
            options: ["A skill with lots of decision making", "A simple repeated action", "A movement with no pressure", "A movement with no information processing"],
            answer: "A skill with lots of decision making"
          }
        ]
      },
      {
        id: "pe-smart-goals",
        title: "Goal Setting: SMART",
        level: "Master Forge",
        status: "Not forged",
        notes: [
          "SMART goals help performers set clear targets.",
          "SMART stands for Specific, Measurable, Achievable, Realistic and Time-bound.",
          "Specific means the goal is clear and focused.",
          "Measurable means progress can be tracked.",
          "Time-bound means the goal has a deadline."
        ],
        questions: [
          {
            q: "What does SMART stand for?",
            options: ["Specific, Measurable, Achievable, Realistic, Time-bound", "Speed, Movement, Agility, Reaction, Timing", "Strength, Muscle, Aerobic, Rest, Training", "Simple, Massive, Active, Ready, Tough"],
            answer: "Specific, Measurable, Achievable, Realistic, Time-bound"
          },
          {
            q: "What does measurable mean?",
            options: ["Progress can be tracked", "The goal is random", "There is no deadline", "It is impossible"],
            answer: "Progress can be tracked"
          },
          {
            q: "What does time-bound mean?",
            options: ["The goal has a deadline", "The goal has no time limit", "The goal cannot be measured", "The goal is vague"],
            answer: "The goal has a deadline"
          }
        ]
      }
    ]
  },
  {
    id: "bio",
    title: "Bio",
    icon: Microscope,
    description: "Biology — What is life, respiration, nutrition, transport, disease and immunity.",
    topics: [
      {
        id: "bio-aerobic-respiration",
        title: "Aerobic Respiration",
        level: "Foundation Forge",
        status: "Not forged",
        notes: [
          "Aerobic respiration releases energy from glucose using oxygen.",
          "Word equation: glucose + oxygen → carbon dioxide + water.",
          "Balanced symbol equation: C6H12O6 + 6O2 → 6CO2 + 6H2O.",
          "The energy released is used to make ATP.",
          "Aerobic respiration mainly happens in the mitochondria."
        ],
        questions: [
          {
            q: "What gas is needed for aerobic respiration?",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
            answer: "Oxygen"
          },
          {
            q: "Where does aerobic respiration mainly happen?",
            options: ["Mitochondria", "Nucleus", "Ribosome", "Cell membrane"],
            answer: "Mitochondria"
          },
          {
            q: "What is ATP used for?",
            options: ["Energy for cell processes", "Making bones longer", "Digesting food", "Carrying genetic code"],
            answer: "Energy for cell processes"
          }
        ]
      },
      {
        id: "bio-obtaining-nutrition",
        title: "Obtaining Nutrition",
        level: "Foundation Forge",
        status: "Not forged",
        notes: [
          "Nutrition is how organisms obtain useful substances from food.",
          "Food provides energy, materials for growth and substances needed for repair.",
          "Humans are heterotrophs because they get food by eating other organisms.",
          "Plants are autotrophs because they make their own food by photosynthesis.",
          "A balanced diet includes carbohydrates, proteins, lipids, vitamins, minerals, fibre and water."
        ],
        questions: [
          {
            q: "What does food provide?",
            options: ["Energy and materials for growth", "Only oxygen", "Only water", "Only carbon dioxide"],
            answer: "Energy and materials for growth"
          },
          {
            q: "What is a heterotroph?",
            options: ["An organism that gets food by eating other organisms", "An organism that makes food from sunlight", "A type of blood cell", "A disease"],
            answer: "An organism that gets food by eating other organisms"
          },
          {
            q: "Which nutrient is mainly used for energy?",
            options: ["Carbohydrates", "Fibre", "Water", "Minerals"],
            answer: "Carbohydrates"
          }
        ]
      },
      {
        id: "bio-biological-molecules",
        title: "Biological Molecules",
        level: "Foundation Forge",
        status: "Not forged",
        notes: [
          "Carbohydrates, proteins and lipids are important biological molecules.",
          "Carbohydrates are used as an energy source.",
          "Proteins are needed for growth, repair and enzymes.",
          "Lipids are used for energy storage and insulation.",
          "Food tests can be used to identify biological molecules."
        ],
        questions: [
          {
            q: "Which molecule is mainly used as an energy source?",
            options: ["Carbohydrate", "Protein", "Water", "DNA only"],
            answer: "Carbohydrate"
          },
          {
            q: "What are proteins needed for?",
            options: ["Growth and repair", "Only insulation", "Only breathing", "Only movement of joints"],
            answer: "Growth and repair"
          },
          {
            q: "What are lipids used for?",
            options: ["Energy storage and insulation", "Making oxygen", "Destroying enzymes", "Carrying nerve impulses only"],
            answer: "Energy storage and insulation"
          }
        ]
      },
      {
        id: "bio-ingestion-mechanical-digestion",
        title: "Ingestion and Mechanical Digestion",
        level: "Steel Forge",
        status: "Not forged",
        notes: [
          "Ingestion is taking food into the mouth.",
          "Mechanical digestion is the physical breakdown of food into smaller pieces.",
          "Teeth break food down by chewing.",
          "The tongue helps move food around the mouth and forms a bolus.",
          "Mechanical digestion increases the surface area of food for enzymes to work on."
        ],
        questions: [
          {
            q: "What is ingestion?",
            options: ["Taking food into the mouth", "Absorbing food into blood", "Removing waste", "Breathing in oxygen"],
            answer: "Taking food into the mouth"
          },
          {
            q: "What is mechanical digestion?",
            options: ["Physical breakdown of food", "Chemical breakdown by enzymes", "Absorption into blood", "Excretion from the body"],
            answer: "Physical breakdown of food"
          },
          {
            q: "Why is mechanical digestion useful?",
            options: ["It increases surface area for enzymes", "It makes oxygen", "It stops digestion", "It kills all bacteria"],
            answer: "It increases surface area for enzymes"
          }
        ]
      },
      {
        id: "bio-chemical-digestion",
        title: "Chemical Digestion",
        level: "Steel Forge",
        status: "Not forged",
        notes: [
          "Chemical digestion uses enzymes to break large insoluble molecules into small soluble molecules.",
          "Amylase breaks starch into sugars.",
          "Protease breaks proteins into amino acids.",
          "Lipase breaks lipids into fatty acids and glycerol.",
          "Small soluble molecules can then be absorbed into the blood."
        ],
        questions: [
          {
            q: "What does amylase break down?",
            options: ["Starch", "Protein", "Lipids", "DNA"],
            answer: "Starch"
          },
          {
            q: "What does protease break proteins into?",
            options: ["Amino acids", "Fatty acids", "Glucose", "Glycerol"],
            answer: "Amino acids"
          },
          {
            q: "What does lipase break lipids into?",
            options: ["Fatty acids and glycerol", "Amino acids", "Sugars", "Water and oxygen"],
            answer: "Fatty acids and glycerol"
          }
        ]
      },
      {
        id: "bio-absorption",
        title: "Absorption",
        level: "Steel Forge",
        status: "Not forged",
        notes: [
          "Absorption is the movement of small soluble food molecules into the blood.",
          "Absorption mainly happens in the small intestine.",
          "The small intestine has villi to increase surface area.",
          "Villi have thin walls to shorten the diffusion distance.",
          "Villi have a good blood supply to carry absorbed molecules away."
        ],
        questions: [
          {
            q: "Where does most absorption happen?",
            options: ["Small intestine", "Stomach", "Mouth", "Large intestine"],
            answer: "Small intestine"
          },
          {
            q: "What do villi do?",
            options: ["Increase surface area", "Make oxygen", "Pump blood", "Produce bile"],
            answer: "Increase surface area"
          },
          {
            q: "Why do villi have a good blood supply?",
            options: ["To carry absorbed molecules away", "To make food bigger", "To stop diffusion", "To produce teeth"],
            answer: "To carry absorbed molecules away"
          }
        ]
      },
      {
        id: "bio-obtaining-oxygen",
        title: "Obtaining Oxygen",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "Oxygen is needed for aerobic respiration.",
          "Air enters through the mouth or nose and travels to the lungs.",
          "Gas exchange happens in the alveoli.",
          "Oxygen diffuses from the alveoli into the blood.",
          "Carbon dioxide diffuses from the blood into the alveoli to be breathed out."
        ],
        questions: [
          {
            q: "Why do humans need oxygen?",
            options: ["For aerobic respiration", "To make bones directly", "To digest fibre", "To produce bile"],
            answer: "For aerobic respiration"
          },
          {
            q: "Where does gas exchange happen?",
            options: ["Alveoli", "Stomach", "Kidney", "Small intestine"],
            answer: "Alveoli"
          },
          {
            q: "Which direction does oxygen diffuse?",
            options: ["From alveoli into blood", "From blood into alveoli", "From stomach into lungs", "From kidney into mouth"],
            answer: "From alveoli into blood"
          }
        ]
      },
      {
        id: "bio-blood",
        title: "Blood",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "Blood is a tissue that transports substances around the body.",
          "Red blood cells carry oxygen using haemoglobin.",
          "White blood cells help defend the body against pathogens.",
          "Platelets help blood clot.",
          "Plasma transports dissolved substances such as carbon dioxide, glucose and urea."
        ],
        questions: [
          {
            q: "What do red blood cells carry?",
            options: ["Oxygen", "Bile", "Enzymes only", "Bones"],
            answer: "Oxygen"
          },
          {
            q: "What do white blood cells do?",
            options: ["Defend against pathogens", "Carry oxygen", "Clot blood", "Pump blood"],
            answer: "Defend against pathogens"
          },
          {
            q: "What do platelets help with?",
            options: ["Blood clotting", "Oxygen transport", "Digestion", "Breathing"],
            answer: "Blood clotting"
          }
        ]
      },
      {
        id: "bio-cardiovascular-system",
        title: "Cardiovascular System",
        level: "Bronze Forge",
        status: "Not forged",
        notes: [
          "The cardiovascular system includes the heart, blood and blood vessels.",
          "The heart pumps blood around the body.",
          "Arteries carry blood away from the heart.",
          "Veins carry blood back to the heart.",
          "Capillaries allow exchange of substances between blood and cells."
        ],
        questions: [
          {
            q: "What does the heart do?",
            options: ["Pumps blood", "Makes oxygen", "Stores urine", "Digests food"],
            answer: "Pumps blood"
          },
          {
            q: "What do arteries do?",
            options: ["Carry blood away from the heart", "Carry blood to the heart", "Make antibodies", "Break down food"],
            answer: "Carry blood away from the heart"
          },
          {
            q: "Where does exchange of substances happen?",
            options: ["Capillaries", "Veins only", "Arteries only", "Platelets"],
            answer: "Capillaries"
          }
        ]
      },
      {
        id: "bio-removing-waste",
        title: "Removing Waste",
        level: "Silver Forge",
        status: "Not forged",
        notes: [
          "Excretion is the removal of waste products of metabolism from the body.",
          "Carbon dioxide is removed by the lungs.",
          "Urea is made in the liver from excess amino acids.",
          "The kidneys remove urea from the blood and produce urine.",
          "Excretion is important because waste substances can become toxic if they build up."
        ],
        questions: [
          {
            q: "What is excretion?",
            options: ["Removal of metabolic waste", "Taking in food", "Mechanical digestion", "Absorption of glucose"],
            answer: "Removal of metabolic waste"
          },
          {
            q: "Which organ removes carbon dioxide?",
            options: ["Lungs", "Kidneys", "Liver", "Stomach"],
            answer: "Lungs"
          },
          {
            q: "Which organs remove urea from the blood?",
            options: ["Kidneys", "Lungs", "Heart", "Small intestine"],
            answer: "Kidneys"
          }
        ]
      },
      {
        id: "bio-life-without-transport-systems",
        title: "Life Without Transport Systems",
        level: "Silver Forge",
        status: "Not forged",
        notes: [
          "Small organisms can rely on diffusion because they have a large surface area to volume ratio.",
          "Diffusion is the movement of particles from high concentration to low concentration.",
          "Larger organisms need transport systems because diffusion alone is too slow.",
          "Transport systems move substances like oxygen, glucose and waste products around the body.",
          "Surface area to volume ratio affects how efficiently substances can move in and out."
        ],
        questions: [
          {
            q: "Why can small organisms rely on diffusion?",
            options: ["Large surface area to volume ratio", "They have no cells", "They have no need for oxygen", "They cannot respire"],
            answer: "Large surface area to volume ratio"
          },
          {
            q: "What is diffusion?",
            options: ["Movement from high to low concentration", "Movement from low to high concentration only", "Pumping blood", "Breaking down food"],
            answer: "Movement from high to low concentration"
          },
          {
            q: "Why do larger organisms need transport systems?",
            options: ["Diffusion alone is too slow", "They do not need glucose", "They have no waste", "They have no cells"],
            answer: "Diffusion alone is too slow"
          }
        ]
      },
      {
        id: "bio-exercise",
        title: "Exercise",
        level: "Silver Forge",
        status: "Not forged",
        notes: [
          "During exercise, muscles need more energy for contraction.",
          "Heart rate increases to deliver more oxygen and glucose to muscles.",
          "Breathing rate increases to take in more oxygen and remove carbon dioxide.",
          "If oxygen supply is not enough, anaerobic respiration can happen.",
          "Anaerobic respiration can cause lactic acid build-up."
        ],
        questions: [
          {
            q: "Why do muscles need more oxygen during exercise?",
            options: ["For more aerobic respiration", "To make bones longer", "To stop blood flow", "To digest food"],
            answer: "For more aerobic respiration"
          },
          {
            q: "What happens to heart rate during exercise?",
            options: ["It increases", "It stops", "It always decreases", "It has no change"],
            answer: "It increases"
          },
          {
            q: "What can build up after anaerobic respiration?",
            options: ["Lactic acid", "Oxygen", "Bile", "Fibre"],
            answer: "Lactic acid"
          }
        ]
      },
      {
        id: "bio-thermoregulation",
        title: "Thermoregulation",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "Thermoregulation is the control of body temperature.",
          "Enzymes work best at an optimum temperature.",
          "If too hot, sweating increases and blood vessels near the skin widen.",
          "If too cold, shivering can occur and blood vessels near the skin narrow.",
          "Thermoregulation uses negative feedback to return body temperature to normal."
        ],
        questions: [
          {
            q: "What is thermoregulation?",
            options: ["Control of body temperature", "Control of blood sugar only", "Digestion of starch", "Making antibodies"],
            answer: "Control of body temperature"
          },
          {
            q: "What happens when the body is too hot?",
            options: ["Sweating increases", "Shivering increases", "Blood vessels narrow only", "No response happens"],
            answer: "Sweating increases"
          },
          {
            q: "Why is temperature control important?",
            options: ["Enzymes need the right temperature", "Bones need to melt", "Blood must stop moving", "Cells do not need enzymes"],
            answer: "Enzymes need the right temperature"
          }
        ]
      },
      {
        id: "bio-lifestyle-diseases",
        title: "Lifestyle Diseases",
        level: "Gold Forge",
        status: "Not forged",
        notes: [
          "Lifestyle diseases can be linked to choices such as diet, smoking, alcohol intake and physical activity levels.",
          "Risk factors increase the chance of developing disease.",
          "A poor diet and low physical activity can increase the risk of obesity and type 2 diabetes.",
          "Smoking increases the risk of lung disease and cardiovascular disease.",
          "Correlation does not always prove causation, but it can show a relationship between factors."
        ],
        questions: [
          {
            q: "What is a risk factor?",
            options: ["Something that increases the chance of disease", "Something that guarantees health", "A type of blood cell", "A digestive enzyme"],
            answer: "Something that increases the chance of disease"
          },
          {
            q: "Smoking increases the risk of which disease type?",
            options: ["Lung disease", "Only broken bones", "Only tooth growth", "Only cartilage damage"],
            answer: "Lung disease"
          },
          {
            q: "What does correlation show?",
            options: ["A relationship between factors", "Definite proof of causation every time", "No link at all", "A type of enzyme"],
            answer: "A relationship between factors"
          }
        ]
      },
      {
        id: "bio-infectious-diseases",
        title: "Infectious Diseases",
        level: "Master Forge",
        status: "Not forged",
        notes: [
          "Infectious diseases are caused by pathogens.",
          "Pathogens include bacteria, viruses, fungi and protists.",
          "Pathogens can spread through air, water, direct contact or vectors.",
          "Good hygiene can reduce the spread of infectious disease.",
          "Vaccination can help protect populations from some infectious diseases."
        ],
        questions: [
          {
            q: "What causes infectious disease?",
            options: ["Pathogens", "Only exercise", "Only bones", "Only oxygen"],
            answer: "Pathogens"
          },
          {
            q: "Which one is a pathogen?",
            options: ["Virus", "Red blood cell", "Platelet", "Alveolus"],
            answer: "Virus"
          },
          {
            q: "Which one can reduce disease spread?",
            options: ["Good hygiene", "Sharing dirty equipment", "Ignoring symptoms", "No hand washing"],
            answer: "Good hygiene"
          }
        ]
      },
      {
        id: "bio-immunity",
        title: "Immunity",
        level: "Master Forge",
        status: "Not forged",
        notes: [
          "The immune system defends the body against pathogens.",
          "White blood cells can destroy pathogens.",
          "Some white blood cells produce antibodies.",
          "Antibodies are specific to antigens on pathogens.",
          "Memory cells allow a faster response if the same pathogen enters again."
        ],
        questions: [
          {
            q: "Which cells are important in immunity?",
            options: ["White blood cells", "Red blood cells only", "Platelets only", "Muscle cells only"],
            answer: "White blood cells"
          },
          {
            q: "What do antibodies bind to?",
            options: ["Antigens", "Cartilage", "Synovial fluid", "Glucose only"],
            answer: "Antigens"
          },
          {
            q: "What do memory cells allow?",
            options: ["A faster response next time", "No immune response", "Less oxygen transport", "Mechanical digestion"],
            answer: "A faster response next time"
          }
        ]
      }
    ]
  }
];

function ProgressRing({ value }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-28 w-28">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112">
        <circle cx="56" cy="56" r={radius} fill="none" stroke="currentColor" strokeWidth="10" className="text-zinc-800" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="text-orange-400 transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xl font-black text-white">{value}%</div>
    </div>
  );
}

export default function App() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0].id);
  const selectedSubject = subjects.find((subject) => subject.id === selectedSubjectId) || subjects[0];
  const [selectedTopicId, setSelectedTopicId] = useState(subjects[0].topics[0].id);
  const selectedTopic = selectedSubject.topics.find((topic) => topic.id === selectedTopicId) || selectedSubject.topics[0];
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [unlocked, setUnlocked] = useState({ "pe-skeletal-structure": true, "bio-aerobic-respiration": true });

  const allTopics = subjects.flatMap((subject) => subject.topics);

  const score = useMemo(() => {
    const correct = selectedTopic.questions.filter((item, index) => answers[index] === item.answer).length;
    return Math.round((correct / selectedTopic.questions.length) * 100);
  }, [answers, selectedTopic]);

  const subjectTopicIndex = selectedSubject.topics.findIndex((topic) => topic.id === selectedTopic.id);
  const nextTopic = selectedSubject.topics[subjectTopicIndex + 1];
  const passed = submitted && score === 100;
  const unlockedCount = allTopics.filter((topic) => unlocked[topic.id]).length;
  const progress = Math.round((unlockedCount / allTopics.length) * 100);

  function changeSubject(subject) {
    setSelectedSubjectId(subject.id);
    const firstUnlockedTopic = subject.topics.find((topic) => unlocked[topic.id]) || subject.topics[0];
    setSelectedTopicId(firstUnlockedTopic.id);
    setAnswers({});
    setSubmitted(false);
  }

  function selectTopic(topic) {
    if (!unlocked[topic.id]) return;
    setSelectedTopicId(topic.id);
    setAnswers({});
    setSubmitted(false);
  }

  function submitQuiz() {
    setSubmitted(true);
    if (score === 100 && nextTopic) {
      setUnlocked((prev) => ({ ...prev, [nextTopic.id]: true }));
    }
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <section className="grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-200">
              <Flame className="h-4 w-4" /> 100% to move on
            </div>
            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              Iron Forge <span className="text-orange-400">Method</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Choose a subject, learn the notes, test yourself, and unlock the next stage only when you score full marks.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl shadow-orange-950/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-orange-300">Total Progress</p>
                  <h2 className="mt-2 text-2xl font-black text-white">{unlockedCount}/{allTopics.length} unlocked</h2>
                  <p className="mt-2 text-zinc-400">Score 100% to unlock each new stage.</p>
                </div>
                <ProgressRing value={progress} />
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            const isSelected = selectedSubject.id === subject.id;
            const subjectUnlocked = subject.topics.filter((topic) => unlocked[topic.id]).length;
            return (
              <button
                key={subject.id}
                onClick={() => changeSubject(subject)}
                className={`rounded-3xl border p-5 text-left transition ${isSelected ? "border-orange-400 bg-orange-400/10" : "border-zinc-800 bg-zinc-900 hover:bg-zinc-800"}`}
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-orange-400/10 p-3 text-orange-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white">{subject.title}</h2>
                    <p className="mt-1 text-sm text-zinc-400">{subject.description}</p>
                    <p className="mt-3 text-sm font-bold text-orange-300">{subjectUnlocked}/{subject.topics.length} stages unlocked</p>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-black text-white">
              <Hammer className="h-6 w-6 text-orange-400" /> {selectedSubject.title} Forge Stages
            </h2>

            {selectedSubject.topics.map((topic) => {
              const isLocked = !unlocked[topic.id];
              const isSelected = selectedTopic.id === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => selectTopic(topic)}
                  className={`w-full rounded-3xl border p-5 text-left transition ${
                    isSelected ? "border-orange-400 bg-orange-400/10" : "border-zinc-800 bg-zinc-900 hover:bg-zinc-800"
                  } ${isLocked ? "cursor-not-allowed opacity-50" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-orange-300">{topic.level}</p>
                      <h3 className="mt-1 text-xl font-black text-white">{topic.title}</h3>
                      <p className="mt-2 text-sm text-zinc-500">{topic.status}</p>
                    </div>
                    {isLocked ? <Lock className="h-5 w-5 text-zinc-500" /> : <ShieldCheck className="h-5 w-5 text-orange-400" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-orange-400" />
                <h2 className="text-2xl font-black text-white">Learn</h2>
              </div>
              <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-zinc-500">{selectedTopic.title}</p>
              <div className="mt-5 space-y-3">
                {selectedTopic.notes.map((note, index) => (
                  <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-300">
                    <span className="mr-2 font-black text-orange-400">{index + 1}.</span>
                    {note}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Timer className="h-6 w-6 text-orange-400" />
                  <h2 className="text-2xl font-black text-white">Test</h2>
                </div>
                {submitted && (
                  <div className={`rounded-full px-3 py-1 text-sm font-black ${score === 100 ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"}`}>
                    {score}%
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-5">
                {selectedTopic.questions.map((item, index) => (
                  <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                    <p className="font-bold text-white">{index + 1}. {item.q}</p>
                    <div className="mt-3 grid gap-2">
                      {item.options.map((option) => {
                        const chosen = answers[index] === option;
                        const correct = submitted && option === item.answer;
                        const wrong = submitted && chosen && option !== item.answer;
                        return (
                          <button
                            key={option}
                            onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [index]: option }))}
                            className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                              chosen ? "border-orange-400 bg-orange-400/10 text-white" : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                            } ${correct ? "border-green-400 bg-green-400/10 text-green-200" : ""} ${wrong ? "border-red-400 bg-red-400/10 text-red-200" : ""}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={submitQuiz} className="rounded-2xl bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600">
                  Strike the Anvil
                </button>
                <button onClick={resetQuiz} className="inline-flex items-center rounded-2xl border border-zinc-700 bg-zinc-900 px-5 py-3 font-bold text-zinc-100 hover:bg-zinc-800">
                  <RotateCcw className="mr-2 h-4 w-4" /> Retry
                </button>
              </div>

              {submitted && !passed && (
                <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-semibold text-red-200">
                  Not forged yet. You need 100%. Re-read the notes and retry.
                </div>
              )}

              {passed && (
                <div className="mt-4 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm font-semibold text-green-200">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" /> Stage forged. Next stage unlocked.
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

