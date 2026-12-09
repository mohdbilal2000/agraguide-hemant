/* Appends one guide object to guides.ts, before the closing `];`.
   Keeps the house formatting rather than re-serialising the whole file. */
import fs from 'node:fs';

const guide = `,
  {
    slug: 'golden-triangle-without-a-tour',
    topic: 'first-time',
    metaTitle: 'Golden Triangle Without a Tour: What You Arrange Yourself',
    metaDescription:
      'You can do Delhi, Agra and Jaipur independently and plenty of people do. One of the three legs is where it stops being easy, and it is the one that decides whether you see Fatehpur Sikri at all.',
    h1: 'Can You Do the Golden Triangle Without a Tour?',
    cardTitle: 'Golden Triangle Without a Tour',
    cardSummary:
      'Yes — and one of the three legs is where most people stop trying. What you would be arranging yourself, and the stop a train quietly costs you.',
    image: '/chai-stop-with-driver.webp',
    updated: '2026-12-09',
    intro: [
      'Yes. Delhi, Agra and Jaipur sit on well-travelled roads with trains, buses, taxis and hotels at every corner, and people travel between them independently every week without incident. Nobody needs a package to see them.',
      'The useful question is narrower than yes or no: which parts are worth arranging yourself. One leg is genuinely easy, one is awkward enough that most people give up on it, and the choice you make there decides whether you see Fatehpur Sikri at all.'
    ],
    sections: [
      {
        heading: 'The three legs, and which one is the problem',
        id: 'three-legs',
        body: [
          'The circuit is three drives. They are not equally easy to do without a car, and the difference between them is bigger than most itineraries let on.'
        ],
        table: {
          caption: 'Doing each leg on public transport',
          headers: ['Leg', 'Best train', 'Verdict'],
          rows: [
            ['Delhi → Agra', 'Gatimaan or Vande Bharat, under two hours, good morning departures', 'Easy. Do this one yourself'],
            ['Agra → Jaipur', 'Roughly three and a half to four hours, but see below', 'Awkward — the timings are the problem'],
            ['Jaipur → Delhi', 'Four to six hours by train or bus, frequent', 'Fine, just long']
          ]
        },
        callout: {
          title: 'The Agra to Jaipur timing problem',
          text: 'The quickest services on this route are not daytime trains. Aggregators list the fastest at around 3h35m to 4h05m, but one of them leaves Agra at 22:00 and reaches Jaipur at 01:50, and the usable daytime intercity leaves at 06:00. Sources disagree on the exact times and they change, so check IRCTC for your date — but the shape holds: there is no Agra–Jaipur equivalent of the Gatimaan.'
        }
      },
      {
        heading: 'What a train cannot take you to',
        id: 'what-trains-miss',
        body: [
          'This is the part that catches people out, and it is not about comfort. Several of the things worth seeing on this circuit are not in the three cities. They are on the roads between them, or outside them.',
          'Fatehpur Sikri is the clearest case. The abandoned Mughal capital sits on the Agra–Jaipur road, roughly an hour out of Agra, and it is the single best reason to drive that leg rather than take the train. On the train you pass nowhere near it. Reaching it independently means a return trip out of Agra on a separate day, which costs you most of that day.',
          'Amber Fort is outside Jaipur rather than in it, so it needs transport at the far end too. None of this is impossible — buses and autos go to both — but each one turns a stop on the way into an expedition of its own.'
        ]
      },
      {
        heading: 'Hiring a car locally: the one thing to ask',
        id: 'commission-stops',
        body: [
          'Most people who travel the circuit independently end up hiring a car and driver for at least part of it, usually arranged at a hotel or on arrival. That is a perfectly good way to do it, and it is cheap compared with what the same thing costs through an agency.',
          'There is one question worth asking before you agree, in writing: does the itinerary include any shopping stops. A car hired cheaply very often is not really cheap — the price is low because the driver earns a commission at a handicraft emporium, a marble workshop or a carpet showroom, and you will be taken to two or three of them. You lose a couple of hours a day and a good deal of goodwill arguing about it.',
          'A straight answer to that question, before money changes hands, tells you most of what you need to know about who you are dealing with.'
        ]
      },
      {
        heading: 'What going independent actually costs you',
        id: 'what-it-costs',
        body: [
          'Not money, mostly. Trains and buses are cheap, hotels cost what they cost either way, and monument tickets are the same price whoever buys them. If the budget is the reason you are asking, independent travel does win, and not by a small margin.',
          'What it costs is time and slack. Someone has to book the trains, which sell out on this route in season. Someone has to move the luggage between stations and hotels. Someone has to decide what happens when a train is three hours late and the Taj closes before you reach it — and on an independent trip that someone is you, in a city you do not know, in a language you do not speak.',
          'On a long, loose trip that is part of the appeal. On four days with a flight home at the end of it, it is the whole risk.'
        ]
      },
      {
        heading: 'The option most people do not know exists',
        id: 'middle-option',
        body: [
          'It is not a choice between a packaged tour and doing everything yourself. The arrangement that suits most first-time visitors is the one in between: hire a car and driver for the circuit, and book your own hotels.',
          'You keep the thing that makes the circuit work — a vehicle that stops at Fatehpur Sikri, waits at Amber Fort, and does not care that your train was late, because there is no train. You keep control of where you sleep and what you spend on it. And you are not buying a fixed itinerary you will want to change by day two.',
          'Ask for it that way and most operators will quote it. If one will not separate the two, that is usually because the hotel margin is where the money is.'
        ]
      },
      {
        heading: 'Who should do it independently',
        id: 'who-should',
        list: [
          'Do it yourself if you have more than a week, enjoy arranging things, and would rather spend an afternoon at a station than in a car.',
          'Do it yourself if the budget is genuinely tight — the saving is real.',
          'Take a car and driver if you have four days or fewer, because the margin for a late train is gone.',
          'Take a car and driver if you are travelling with young children or anyone who cannot carry their own luggage up a station footbridge.',
          'Take a car and driver if Fatehpur Sikri matters to you, because the alternative is losing a day to reach it.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can you travel the Golden Triangle entirely by train?',
        answer: 'Yes, all three legs have trains, and Delhi to Agra is genuinely quick. The weak link is Agra to Jaipur, where the schedule rather than the distance is the problem, and the train skips Fatehpur Sikri entirely.'
      },
      {
        question: 'Is there a fast train from Agra to Jaipur?',
        answer: 'Not in the way there is from Delhi to Agra. Aggregators list the quickest at roughly three and a half to four hours, but the fastest services include an overnight one arriving around 01:50, and the practical daytime option leaves Agra at about 06:00. Check IRCTC for your date, as these change.'
      },
      {
        question: 'How do you get to Fatehpur Sikri without a car?',
        answer: 'Buses run from Agra and take around an hour and a half each way, so it becomes a half or full day out of Agra rather than a stop on the way to Jaipur. With a car it costs you an hour or two of a drive you were making anyway.'
      },
      {
        question: 'Can I hire a car and driver but book my own hotels?',
        answer: 'Yes, and it is worth asking for. It is the arrangement that suits most first-time visitors — the vehicle solves the parts of the circuit that are genuinely awkward, and you keep control of where you stay and what you spend.'
      },
      {
        question: 'Is it cheaper to do the Golden Triangle independently?',
        answer: 'Yes, clearly. Trains and buses cost a fraction of a private car, and nothing else changes — hotels and monument tickets are the same price whoever books them. What you pay instead is in planning time and in having no fallback when something runs late.'
      }
    ],
    related: [
      {
        label: 'Golden Triangle 4-Day Tour',
        to: '/plans/golden-triangle-4d',
        note: 'A car and a licensed guide for the circuit, Fatehpur Sikri included on the Agra–Jaipur leg, and no commission stops anywhere in it.'
      },
      {
        label: 'Golden Triangle 5-Day Tour',
        to: '/plans/golden-triangle-5d',
        note: 'The same route with the day back that makes it unhurried — two nights somewhere, and time that is not scheduled.'
      },
      {
        label: 'Hire a Licensed Guide and Private Car',
        to: '/guide-booking',
        note: 'Car and driver for the circuit with your own hotels, if that is the part you would rather arrange yourself.'
      }
    ],
    seeAlso: [
      { label: 'Is the Golden Triangle worth it?', to: '/guides/is-golden-triangle-worth-it' },
      { label: 'Delhi to Agra: train, car or bus', to: '/guides/delhi-to-agra' },
      { label: 'Delhi itinerary: 1, 2 or 3 days', to: '/guides/delhi-itinerary-1-2-3-days' },
      { label: 'Do you need a guide at the Taj Mahal?', to: '/guides/do-you-need-a-guide-taj-mahal' },
      { label: 'Is Jaipur safe for tourists?', to: '/guides/is-jaipur-safe-for-tourists' }
    ]
  }
];
`;

const p = 'guides.ts';
const src = fs.readFileSync(p, 'utf8');
const end = src.lastIndexOf('\n  }\n];');
if (end < 0) throw new Error('could not find the end of the GUIDES array');
fs.writeFileSync(p, src.slice(0, end + 4) + guide);
console.log('appended golden-triangle-without-a-tour');
