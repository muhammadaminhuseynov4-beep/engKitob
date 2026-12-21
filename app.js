    const STORAGE_KEY = 'engkitob_v4_dual_track_state';
    const TRACK_STORAGE_KEYS = {
      academic: 'engkitob_academic_state',
      general: 'engkitob_general_state'
    };
    const READING_CONTENT_VERSION = 2;

    const READING_BANDS = {
      academic: [
        { min: 39, max: 40, band: 9.0 }, { min: 37, max: 38, band: 8.5 },
        { min: 35, max: 36, band: 8.0 }, { min: 33, max: 34, band: 7.5 },
        { min: 30, max: 32, band: 7.0 }, { min: 27, max: 29, band: 6.5 },
        { min: 23, max: 26, band: 6.0 }, { min: 19, max: 22, band: 5.5 },
        { min: 15, max: 18, band: 5.0 }, { min: 13, max: 14, band: 4.5 },
        { min: 10, max: 12, band: 4.0 }, { min: 1, max: 9, band: 3.5 },
        { min: 0, max: 0, band: 0.0 }
      ],
      general: [
        { min: 40, max: 40, band: 9.0 }, { min: 39, max: 39, band: 8.5 },
        { min: 37, max: 38, band: 8.0 }, { min: 36, max: 36, band: 7.5 },
        { min: 34, max: 35, band: 7.0 }, { min: 32, max: 33, band: 6.5 },
        { min: 30, max: 31, band: 6.0 }, { min: 27, max: 29, band: 5.5 },
        { min: 23, max: 26, band: 5.0 }, { min: 19, max: 22, band: 4.5 },
        { min: 15, max: 18, band: 4.0 }, { min: 1, max: 14, band: 3.5 },
        { min: 0, max: 0, band: 0.0 }
      ]
    };

    function getReadingBand(raw, track) {
      const score = Math.max(0, Math.min(40, Number(raw) || 0));
      const row = READING_BANDS[track].find(item => score >= item.min && score <= item.max);
      return row ? row.band : 0;
    }

    function renderReadingConversionTable() {
      const rows = READING_BANDS[activeTrack].filter(row => row.max > 0);
      document.getElementById('reading-conversion-table').innerHTML =
        `<table class="conversion-table"><caption>${activeTrack === 'academic' ? 'Academic' : 'General Training'} reading conversion</caption><thead><tr><th>Correct answers</th><th>Estimated band</th></tr></thead><tbody>${rows.map(row =>
          `<tr><td>${row.min === row.max ? row.min : `${row.min}–${row.max}`}</td><td>${row.band.toFixed(1)}</td></tr>`
        ).join('')}</tbody></table>`;
    }

    /* Deduplicated Dual-Track Data Bank */
    const DATA_BANK = {
      academic: {
        reading: [
          {
            id: 'acad-r1',
            title: 'Academic Reading Paper 1: Chronobiology, Urban Forests & Quantum Sensors',
            passages: [
              {
                title: 'Passage 1: Chronobiology and Shift Work',
                meta: 'Academic · Paragraphs A–F · Questions 1–13',
                paragraphs: [
                  { label: 'A', text: 'For most of human history, daily life was governed by the sun. Modern industrial economies rely heavily on round-the-clock operations in hospitals, aviation, and logistics. Roughly one fifth of the global workforce now works irregular or night shifts. Such schedules keep essential services operating, but they require people to be active at times when the body is normally preparing for sleep. Researchers therefore examine how work patterns can be arranged to reduce strain without interrupting public services.' },
                  { label: 'B', text: 'Inside the brain sits the suprachiasmatic nucleus (SCN), a cluster of roughly 20,000 neurons acting as the master circadian clock. Light detected by retinal cells signals the SCN to suppress melatonin during the day and release it after dusk. The clock coordinates daily changes in temperature, alertness and hormone release. It does not work in isolation: meal timing and social routines also influence sleep, although light is its strongest external signal. A rapid change in a work schedule can leave this internal rhythm temporarily out of step with local time.' },
                  { label: 'C', text: 'Chronic circadian misalignment impairs reaction speed, working memory, and emotional regulation among long-term night employees. These effects are not always obvious to the worker, which is why supervisors are encouraged to consider fatigue when assigning safety-critical tasks. A short break may restore subjective alertness without fully correcting slower responses. Researchers also distinguish temporary tiredness after one demanding shift from persistent disruption across months or years.' },
                  { label: 'D', text: 'Insulin sensitivity declines when meals are eaten at 3:00 a.m., explaining why shift workers face higher statistical risks of type 2 diabetes. The timing of food appears to matter as well as its quantity, because the body processes nutrients differently across the day-night cycle. This finding describes an increased risk across groups rather than a diagnosis for every individual. Regular meal breaks and access to nutritious food are practical workplace measures, though they cannot remove every health effect associated with night work.' },
                  { label: 'E', text: 'Forward-rotating shifts—morning to afternoon to night—align more naturally with the human biological clock, which slightly exceeds 24 hours. Moving the start time later from one shift to the next generally asks workers to delay sleep rather than repeatedly advance it. The difference may seem small, but predictable rotations give the body more opportunity to adjust. Employers still need to protect recovery time between shifts and avoid making a preferred rotation excessively long.' },
                  { label: 'F', text: 'Blue-enriched overhead lighting early in a night shift improves alertness, while amber-tinted glasses on the commute home prevent morning sunlight from delaying sleep. Lighting should be matched to the time of day: bright exposure can help during the working period, whereas a dark, quiet bedroom supports rest after it. Glasses are only one part of a routine and must not make driving unsafe. Consistency in the commute, sleeping environment and daily schedule can reinforce the benefit of carefully timed light.' }
                ],
                questions: [
                  { num: 1, type: 'True/False/Not Given', text: 'Roughly 20% of workers worldwide work irregular or night shifts.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph A states roughly one fifth (20%).' },
                  { num: 2, type: 'True/False/Not Given', text: 'The SCN contains over one million neurons.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Paragraph B states roughly 20,000 neurons.' },
                  { num: 3, type: 'True/False/Not Given', text: 'Daylight suppresses melatonin production via retinal signals.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph B explicitly confirms this.' },
                  { num: 4, type: 'True/False/Not Given', text: 'Night-shift nurses earn double the salary of daytime nurses.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Salaries are not mentioned.' },
                  { num: 5, type: 'True/False/Not Given', text: 'Backward-rotating shifts fit the biological clock better than forward-rotating ones.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Paragraph E says forward-rotating shifts align more naturally.' },
                  { num: 6, type: 'Matching Information', text: 'Which paragraph mentions amber-tinted glasses?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Paragraph F mentions amber-tinted glasses.' },
                  { num: 7, type: 'Matching Information', text: 'Which paragraph discusses insulin sensitivity at 3:00 a.m.?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Paragraph D mentions declining insulin sensitivity.' },
                  { num: 8, type: 'Matching Information', text: 'Which paragraph notes impaired working memory?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'C', exp: 'Paragraph C lists working memory.' },
                  { num: 9, type: 'Matching Information', text: 'Which paragraph lists hospitals and aviation as 24-hour industries?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'A', exp: 'Paragraph A gives those examples.' },
                  { num: 10, type: 'Note Completion', text: 'The master clock is the suprachiasmatic ______.', inputType: 'text', answer: 'nucleus', exp: 'Paragraph B names it the suprachiasmatic nucleus.' },
                  { num: 11, type: 'Note Completion', text: 'Lighting early in a night shift should be ______-enriched.', inputType: 'text', answer: 'blue', exp: 'Paragraph F specifies blue-enriched lighting.' },
                  { num: 12, type: 'Multiple Choice', text: 'Why do forward-rotating shifts work better?', options: ['A. Shorter shifts', 'B. Human clock slightly exceeds 24 hours', 'C. Stops melatonin', 'D. No light needed'], answer: 'B', exp: 'Paragraph E states the clock slightly exceeds 24 hours.' },
                  { num: 13, type: 'Multiple Choice', text: 'Why wear amber glasses on the commute home?', options: ['A. Night vision', 'B. Block morning light from delaying sleep', 'C. Boost insulin', 'D. Fashion'], answer: 'B', exp: 'Paragraph F explains this purpose.' }
                ]
              },
              {
                title: 'Passage 2: Urban Forests and Heat Islands',
                meta: 'Academic · Paragraphs A–F · Questions 14–26',
                paragraphs: [
                  { label: 'A', text: 'Dark asphalt and concrete rooftops make downtown districts 4 to 7 degrees Celsius warmer than surrounding rural areas—the urban heat island effect. Roads and buildings absorb solar energy during the day and release it slowly after sunset, while the countryside cools more quickly. The difference is most noticeable during hot weather and can increase demand for air conditioning. It is not uniform across a city: the amount of shade, building density and nearby water all influence local temperatures.' },
                  { label: 'B', text: 'Urban forests cool cities by shading pavement and releasing water vapor through leaf pores in a process called evapotranspiration. Shade reduces the amount of solar radiation reaching walls and roads, while evaporation transfers heat from the surrounding air. Trees also make walking routes more comfortable and can intercept some rain before it reaches drains. Their cooling effect depends on species, canopy size, water availability and the condition of the surrounding soil, so simply counting planted trunks gives an incomplete picture.' },
                  { label: 'C', text: 'Planting a single species such as elm leaves cities vulnerable when invasive fungal diseases strike; species diversity is essential. A disease that spreads rapidly through a uniform population can remove much of a city’s canopy in only a few seasons. Planners therefore mix species with different growth habits and tolerances, while selecting trees suited to local conditions. Diversity does not guarantee that no tree will become ill, but it reduces the chance that one pest will cause widespread damage.' },
                  { label: 'D', text: 'Mature shade trees require uncompacted soil beneath sidewalks to store rainwater and oxygen; otherwise roots lift paving stones. Construction equipment can compress soil into a dense layer that prevents water and air from reaching roots. When a tree is planted in a restricted pit, roots may grow towards the surface in search of both. Designers can provide connected soil trenches and permeable surfaces, allowing roots to spread without forcing pavement upward.' },
                  { label: 'E', text: 'Every dollar invested in canopy maintenance returns two to five dollars in benefits such as lower air-conditioning demand and reduced stormwater runoff. The estimate includes savings that are not always visible in a parks department budget, including cooler buildings and less pressure on drainage systems. Young trees need watering and pruning before they provide a full canopy, so cities must plan for maintenance as well as planting. The return varies by location and by how benefits are measured.' },
                  { label: 'F', text: 'Several cities use satellite thermal maps to prioritize tree planting in low-income neighborhoods lacking park space. A map can reveal blocks where surface temperatures are high and shade is scarce, helping planners direct limited funds towards areas with greater exposure. Residents are consulted because a planting plan must account for pavements, underground services and community preferences. Remote sensing identifies possible priorities, but field visits are still needed to decide which sites can support healthy trees.' }
                ],
                questions: [
                  { num: 14, type: 'True/False/Not Given', text: 'Downtown zones can be up to 7°C warmer than rural areas.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph A states 4 to 7 degrees Celsius warmer.' },
                  { num: 15, type: 'True/False/Not Given', text: 'Evapotranspiration absorbs water vapor from city air.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Paragraph B states trees release water vapor.' },
                  { num: 16, type: 'True/False/Not Given', text: 'Lack of species diversity worsened elm disease losses.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph C confirms this.' },
                  { num: 17, type: 'True/False/Not Given', text: 'Cities spend over 10% of their budget on trees.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Not mentioned in the text.' },
                  { num: 18, type: 'Matching Information', text: 'Which paragraph mentions satellite thermal maps?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Paragraph F mentions thermal maps.' },
                  { num: 19, type: 'Matching Information', text: 'Which paragraph estimates economic returns per dollar?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E gives the $2–$5 return.' },
                  { num: 20, type: 'Matching Information', text: 'Which paragraph explains roots lifting paving stones?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Paragraph D explains soil constraints.' },
                  { num: 21, type: 'Note Completion', text: 'Trees cool air by releasing water vapor via ______.', inputType: 'text', answer: 'evapotranspiration', exp: 'Paragraph B defines evapotranspiration.' },
                  { num: 22, type: 'Note Completion', text: 'Planners stress species ______ to resist disease.', inputType: 'text', answer: 'diversity', exp: 'Paragraph C names species diversity.' },
                  { num: 23, type: 'Note Completion', text: 'Each dollar spent yields two to ______ dollars back.', inputType: 'text', answer: 'five', exp: 'Paragraph E states two to five.' },
                  { num: 24, type: 'Multiple Choice', text: 'What happens without uncompacted soil?', options: ['A. Faster cooling', 'B. Roots lift pavement', 'C. Disease immunity', 'D. No rain needed'], answer: 'B', exp: 'Paragraph D states roots lift paving stones.' },
                  { num: 25, type: 'Multiple Choice', text: 'Which is NOT a listed benefit in Paragraph E?', options: ['A. Lower AC demand', 'B. Reduced runoff', 'C. Higher taxes', 'D. All listed'], answer: 'C', exp: 'Higher taxes are not mentioned.' },
                  { num: 26, type: 'Multiple Choice', text: 'Why are thermal maps used?', options: ['A. Find pipes', 'B. Target hotter underserved areas', 'C. Measure asphalt', 'D. Track birds'], answer: 'B', exp: 'Paragraph F states low-income neighborhoods lacking parks.' }
                ]
              },
              {
                title: 'Passage 3: Quantum Sensors in Navigation',
                meta: 'Academic · Paragraphs A–F · Questions 27–40',
                paragraphs: [
                  { label: 'A', text: 'Satellite signals like GPS are extremely weak on Earth, making them vulnerable to unintentional interference or deliberate jamming. Buildings, terrain and atmospheric conditions can also reduce reception in particular locations. Navigation systems usually combine satellite readings with other measurements, but a prolonged loss of signal can still create uncertainty. This has encouraged engineers to explore sensors that can estimate movement independently and continue operating when external radio signals are unavailable.' },
                  { label: 'B', text: 'Quantum inertial sensors trap ultra-cold atoms in a vacuum and observe their wave behavior without needing external signals. A carefully controlled sequence of laser pulses allows the atoms to act as exceptionally sensitive reference points. Their measured phase changes as the device accelerates or rotates, providing information about movement. The equipment is more complex than a conventional sensor, but its measurements are linked to stable physical properties rather than a signal transmitted from space.' },
                  { label: 'C', text: 'Classical accelerometers accumulate drift errors, whereas atomic sensors rely on immutable physical constants. A small measurement error in a conventional unit can build up each time the device estimates a change in position, so its calculated route gradually diverges from reality. Calibration and corrections limit this effect but do not eliminate it. Atomic measurements offer a different reference, although a complete navigation system still needs reliable engineering and careful interpretation of its data.' },
                  { label: 'D', text: 'In 2024 maritime trials, a compact quantum compass navigated reliably even with satellite receivers switched off. The test took place on a working vessel, where researchers compared the instrument’s estimated movement with independent reference measurements. The result demonstrated that the technology can operate without a live satellite link under trial conditions. It was an important demonstration rather than evidence that every vehicle can already use the instrument as a routine replacement.' },
                  { label: 'E', text: 'Commercialization hurdles include high cost, power draw, and sensitivity to intense vibrations in helicopters and trucks. Laboratory equipment can be isolated from disturbance, but a practical unit must survive movement, temperature changes and limited access to power. Miniaturisation may reduce size, yet it can make thermal management and vibration control harder. Engineers are testing mounting systems and improved components; until these challenges are addressed, the technology is more suitable for specialized trials than mass deployment.' },
                  { label: 'F', text: 'Specialists predict a hybrid future where GPS handles routine positioning and quantum units act as an unjammable backup. In this arrangement, the two systems can cross-check each other: satellite positioning supplies frequent updates, while an inertial instrument bridges periods when those updates are missing. Such a combination could improve resilience for ships, aircraft and emergency services. The forecast is not that quantum devices will immediately replace GPS, but that their complementary strengths may make navigation more dependable.' }
                ],
                questions: [
                  { num: 27, type: 'Yes/No/Not Given', text: 'GPS signals are vulnerable because they are weak on Earth.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph A confirms this.' },
                  { num: 28, type: 'Yes/No/Not Given', text: 'Quantum sensors require constant satellite links.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph B says no external signal.' },
                  { num: 29, type: 'Yes/No/Not Given', text: 'Classical accelerometers accumulate drift errors.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph C states this directly.' },
                  { num: 30, type: 'Yes/No/Not Given', text: 'Quantum compasses are standard on all commercial jets.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Not mentioned.' },
                  { num: 31, type: 'Yes/No/Not Given', text: 'Experts think quantum sensors will completely replace GPS in 5 years.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph F predicts a hybrid future.' },
                  { num: 32, type: 'Matching Information', text: 'Which paragraph mentions the 2024 ocean trial?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Paragraph D reports the trial.' },
                  { num: 33, type: 'Matching Information', text: 'Which paragraph mentions cost and vibration hurdles?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E lists those hurdles.' },
                  { num: 34, type: 'Matching Information', text: 'Which paragraph mentions ultra-cold atoms in a vacuum?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'B', exp: 'Paragraph B describes the atoms.' },
                  { num: 35, type: 'Summary Completion', text: 'Quantum devices track ultra-cold ______ as waves.', inputType: 'text', answer: 'atoms', exp: 'Paragraph B says atoms.' },
                  { num: 36, type: 'Summary Completion', text: 'Classical devices suffer from ______ errors.', inputType: 'text', answer: 'drift', exp: 'Paragraph C says drift.' },
                  { num: 37, type: 'Summary Completion', text: 'Experts expect a ______ future.', inputType: 'text', answer: 'hybrid', exp: 'Paragraph F says hybrid.' },
                  { num: 38, type: 'Multiple Choice', text: 'What happened in the 2024 trial?', options: ['A. Failed in storms', 'B. Navigated without satellite receivers', 'C. Moved orbits', 'D. Used old compass'], answer: 'B', exp: 'Paragraph D confirms receivers were off.' },
                  { num: 39, type: 'Multiple Choice', text: 'What affects prototypes in helicopters?', options: ['A. Pressure', 'B. Intense vibrations', 'C. Fuel', 'D. Solar flares'], answer: 'B', exp: 'Paragraph E mentions vibrations.' },
                  { num: 40, type: 'Multiple Choice', text: 'Expected near-term role for quantum units?', options: ['A. Gaming', 'B. Unjammable backup', 'C. Batteries', 'D. Satellites'], answer: 'B', exp: 'Paragraph F describes an unjammable backup.' }
                ]
              }
            ]
          }
        ],
        listening: [
          {
            id: 'acad-l1',
            title: 'Listening Exam 2: Marine Biology Field Station (Full 4 Sections)',
            transcript: 'Section 1: Receptionist: Good morning, Marine Field Station. Caller: Hello, I am booking a three-night research cabin starting June 14. Receptionist: Cabin 7 is available at $85 per night, and the lab safety briefing starts at 9:00 a.m. Section 2: Guide: Welcome to the harbour tour. Electric shuttle boats depart every 20 minutes from Pier B. Please wear life vests near the tidal dock. Section 3: Student A: For our seagrass essay, should we focus on carbon storage? Student B: Yes, meadows bury carbon up to 35 times faster than tropical rainforests. Section 4: Lecturer: Today we examine coastal sponge-city architecture. Permeable pavements reduce flash-flood peaks by diverting rainwater directly into underground gravel reservoirs.',
            questions: [
              { num: 1, text: 'Which cabin number is available starting June 14?', answer: '7', exp: 'Section 1 mentions Cabin 7.' },
              { num: 2, text: 'What time does the lab safety briefing begin?', answer: '9:00', exp: 'Section 1 states 9:00 a.m.' },
              { num: 3, text: 'Which pier do electric shuttle boats depart from?', answer: 'B', exp: 'Section 2 specifies Pier B.' },
              { num: 4, text: 'How many times faster can seagrass meadows bury carbon?', answer: '35', exp: 'Section 3 states 35 times faster.' },
              { num: 5, text: 'What type of pavements reduce flash-flood peaks?', answer: 'permeable', exp: 'Section 4 mentions permeable pavements.' }
            ]
          },
          {
            id: 'acad-l2',
            title: 'Listening Exam 3: Archaeological Field School (Full 4 Sections)',
            transcript: 'Section 1: Coordinator: Welcome to the Bronze Age dig registration. The tool deposit is $40, fully refunded when you return your trowel. Section 2: Site Lead: Trench 3 is restricted to certified surveyors because of unstable limestone edges. Section 3: Tutor: Compare radiocarbon dates from charcoal samples rather than surface pottery shards. Section 4: Lecturer: Ancient metallurgy relied on tin-copper alloys mixed at roughly a 1-to-9 ratio to produce durable bronze blades.',
            questions: [
              { num: 1, text: 'How much is the refundable tool deposit (in dollars)?', answer: '40', exp: 'Section 1 says $40.' },
              { num: 2, text: 'Which trench is restricted to certified surveyors?', answer: '3', exp: 'Section 2 says Trench 3.' },
              { num: 3, text: 'Which sample type gives better radiocarbon dates?', answer: 'charcoal', exp: 'Section 3 recommends charcoal samples.' },
              { num: 4, text: 'Bronze mixed tin and copper at roughly a 1-to-___ ratio.', answer: '9', exp: 'Section 4 mentions 1-to-9.' }
            ]
          }
        ],
        writing: [
          {
            id: 'acad-w1',
            label: 'Task 1 (Report)',
            target: 150,
            prompt: 'Write a report summarizing the shift in renewable electricity generation from 2015 (22%) to 2025 (48%), noting that solar grew fastest while coal declined.',
            model: 'Overall, renewable electricity generation more than doubled between 2015 and 2025, rising from 22% to 48% of total output. Solar power recorded the steepest expansion, whereas coal fell steadily across the decade.'
          },
          {
            id: 'acad-w2',
            label: 'Task 2 (Essay)',
            target: 250,
            prompt: 'Some people argue universities should prioritize practical job skills over theoretical research. To what extent do you agree or disagree?',
            model: 'While practical skills undoubtedly enhance immediate employability, theoretical research remains the foundation of long-term innovation. Therefore, modern universities should integrate both disciplines rather than sacrificing one for the other.'
          }
        ],
        speaking: {
          prompt: 'Part 2 Cue Card: Describe a scientific discovery or piece of technology that changed how people study or work. Explain what it is, how you use it, and why it matters.'
        }
      },
      general: {
        reading: [
          {
            id: 'gen-r1',
            title: 'General Training Paper 1: Everyday Notices, Workplace Policies & Repair Cafés',
            passages: [
              {
                title: 'Section 1: Everyday Community & Service Notices',
                meta: 'General Training · Paragraphs A–F · Questions 1–14',
                paragraphs: [
                  { label: 'A', text: 'Meadowbrook Library: Starting Monday, weekday hours extend to 8:00 p.m. Study rooms may be reserved online up to seven days in advance at no charge.' },
                  { label: 'B', text: 'Riverside Recycling: Accepted items include glass bottles, flattened cardboard, and aluminum cans. Electronics must go to the Central Depot.' },
                  { label: 'C', text: 'Oakwood Pool Pass: $45/month for residents and $60/month for non-residents. Passes auto-renew unless cancelled 10 days before billing.' },
                  { label: 'D', text: 'City Rail Maintenance: Replacement buses depart every 15 minutes from Bay 4 outside Northgate Station.' },
                  { label: 'E', text: 'Sunnyvale Dental Clinic: New patients receive a 20% discount. Missed appointments without 24 hours notice incur a $25 fee.' },
                  { label: 'F', text: 'Farmers Market: Open Sundays 7:30 a.m. to 1:00 p.m. Bringing reusable tote bags is encouraged.' }
                ],
                questions: [
                  { num: 1, type: 'True/False/Not Given', text: 'Study rooms at the library cost $10 to book.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Notice A says at no charge.' },
                  { num: 2, type: 'True/False/Not Given', text: 'Flattened cardboard is accepted at Riverside Recycling.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Notice B confirms it.' },
                  { num: 3, type: 'True/False/Not Given', text: 'Old laptops can be left at Riverside Recycling.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Electronics must go to the Central Depot.' },
                  { num: 4, type: 'True/False/Not Given', text: 'Non-residents pay $15 more per month than residents.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: '$60 minus $45 equals $15.' },
                  { num: 5, type: 'True/False/Not Given', text: 'Replacement buses run every 15 minutes.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Notice D states every 15 minutes.' },
                  { num: 6, type: 'Matching Information', text: 'Which notice mentions a $25 cancellation fee?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Notice E mentions $25.' },
                  { num: 7, type: 'Matching Information', text: 'Which notice encourages reusable bags?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Notice F mentions reusable tote bags.' },
                  { num: 8, type: 'Matching Information', text: 'Which notice mentions auto-renewal?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'C', exp: 'Notice C explains auto-renewal.' },
                  { num: 9, type: 'Note Completion', text: 'Replacement buses depart from Bay ______.', inputType: 'text', answer: '4', exp: 'Notice D states Bay 4.' },
                  { num: 10, type: 'Note Completion', text: 'New dental patients get ______% off.', inputType: 'text', answer: '20', exp: 'Notice E states 20%.' },
                  { num: 11, type: 'Note Completion', text: 'Market opens Sundays at 7:30 ______.', inputType: 'text', answer: 'a.m.', exp: 'Notice F says 7:30 a.m.' },
                  { num: 12, type: 'Multiple Choice', text: 'Max advance booking for study rooms?', options: ['A. 2 days', 'B. 5 days', 'C. 7 days', 'D. 14 days'], answer: 'C', exp: 'Notice A says seven days.' },
                  { num: 13, type: 'True/False/Not Given', text: 'Library weekend hours are changing.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Only weekday hours are mentioned here.' },
                  { num: 14, type: 'True/False/Not Given', text: 'The Farmers Market sells organic honey.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Not specified in the notice.' }
                ]
              },
              {
                title: 'Section 2: Workplace Policies',
                meta: 'General Training · Paragraphs A–F · Questions 15–27',
                paragraphs: [
                  { label: 'A', text: 'Hybrid Work: Staff may work remotely two days weekly after a 90-day probation. Tuesdays are office anchor days.' },
                  { label: 'B', text: 'Annual Leave: 20 paid days per year. Leave over three days needs two weeks advance notice.' },
                  { label: 'C', text: 'Expenses: Itemized receipts are repaid in 14 business days.' },
                  { label: 'D', text: 'IT Security: Laptops lock automatically after five minutes of inactivity.' },
                  { label: 'E', text: 'Training Stipend: $800 per year for line-manager approved courses.' },
                  { label: 'F', text: 'Cycle-to-Work: Secure bike racks, Level 1 showers, and 50% off bike checks.' }
                ],
                questions: [
                  { num: 15, type: 'True/False/Not Given', text: 'New hires can work remotely immediately.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Requires 90-day probation first.' },
                  { num: 16, type: 'True/False/Not Given', text: 'Tuesdays are in-office anchor days.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Policy A confirms this.' },
                  { num: 17, type: 'True/False/Not Given', text: 'Annual leave is 20 paid days.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Policy B confirms 20 days.' },
                  { num: 18, type: 'Matching Information', text: 'Which policy mentions Level 1 showers?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Policy F lists showers.' },
                  { num: 19, type: 'Matching Information', text: 'Which policy covers laptop locking?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Policy D covers IT Security.' },
                  { num: 20, type: 'Note Completion', text: 'Laptops lock after ______ minutes.', inputType: 'text', answer: 'five', exp: 'Policy D says five minutes.' },
                  { num: 21, type: 'Note Completion', text: 'Annual training stipend is $______.', inputType: 'text', answer: '800', exp: 'Policy E says $800.' },
                  { num: 22, type: 'Note Completion', text: 'Expenses are repaid within ______ business days.', inputType: 'text', answer: '14', exp: 'Policy C says 14 days.' },
                  { num: 23, type: 'Multiple Choice', text: 'Bike check discount?', options: ['A. 20%', 'B. 30%', 'C. 50%', 'D. 75%'], answer: 'C', exp: 'Policy F says 50%.' },
                  { num: 24, type: 'True/False/Not Given', text: 'Managers approve training courses.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Policy E states line-manager approved.' },
                  { num: 25, type: 'Multiple Choice', text: 'Notice for 5-day leave?', options: ['A. 3 days', 'B. 1 week', 'C. 2 weeks', 'D. 1 month'], answer: 'C', exp: 'Policy B requires two weeks.' },
                  { num: 26, type: 'Multiple Choice', text: 'Shower location?', options: ['A. Basement', 'B. Level 1', 'C. Level 2', 'D. Rooftop'], answer: 'B', exp: 'Policy F says Level 1.' },
                  { num: 27, type: 'True/False/Not Given', text: 'Part-time staff get double stipends.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Not stated.' }
                ]
              },
              {
                title: 'Section 3: Community Repair Cafés',
                meta: 'General Training · Longer Text · Paragraphs A–F · Questions 28–40',
                paragraphs: [
                  { label: 'A', text: 'Repair cafés are free monthly gatherings in community halls or libraries linking residents with volunteer fixers. People bring small household objects that have stopped working, from lamps to torn clothing, and volunteers help them decide whether a repair is possible. The events are not commercial repair shops: their purpose is to share skills and keep useful items in service. Organisers usually ask visitors to book a time because tools and specialist volunteers are limited.' },
                  { label: 'B', text: 'Launched in Amsterdam in 2009 by journalist Martine Postma to cut unnecessary household waste. The first meetings were organised around the idea that many discarded objects could be repaired if people had access to practical help. The model was easy for community groups to adapt, and similar gatherings later appeared in other countries. Local cafés differ in size and schedule, but they share the aim of making repair visible and approachable.' },
                  { label: 'C', text: 'Visitors sit beside volunteers to learn basic repair skills firsthand. Rather than leaving an item at a counter, a visitor watches each step and is invited to take part when it is safe to do so. Volunteers explain which tools are appropriate and why a component failed, helping people recognise similar problems in the future. Some repairs cannot be completed during one session, but even a diagnosis can help an owner decide whether to seek a specialist.' },
                  { label: 'D', text: 'Extending an appliance’s life by three years cuts its lifetime carbon footprint by saving energy and rare minerals. Manufacturing a replacement requires materials, transport and energy, so delaying that purchase can avoid some of these impacts. The size of the benefit depends on the appliance and how efficiently it operates; an old, wasteful device may not always be the best one to keep. Repair cafés encourage informed choices rather than claiming that every repair is automatically environmentally beneficial.' },
                  { label: 'E', text: 'Retirees gain a renewed sense of purpose while newcomers meet neighbors. People who have spent years maintaining household equipment can pass on knowledge that is rarely taught in formal classes. At the same time, visitors who have recently moved into an area can meet residents while working on a shared practical task. These social effects are difficult to express in a waste statistic, yet participants often describe them as a valuable reason to return.' },
                  { label: 'F', text: 'Advocates push for right-to-repair laws so manufacturers provide accessible spare parts. They argue that owners and independent workshops need repair instructions and components at reasonable prices, particularly for products that are otherwise discarded after a minor fault. Campaigners do not expect volunteers to repair every modern device; some products require specialist equipment or safety checks. Their broader goal is to make repair a realistic option instead of restricting it to manufacturer service centres.' }
                ],
                questions: [
                  { num: 28, type: 'Yes/No/Not Given', text: 'Repair cafés charge an hourly labor fee.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph A says free.' },
                  { num: 29, type: 'Yes/No/Not Given', text: 'The movement started in Amsterdam in 2009.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph B confirms this.' },
                  { num: 30, type: 'Yes/No/Not Given', text: 'Visitors drop items off and leave.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph C says they sit and learn.' },
                  { num: 31, type: 'Yes/No/Not Given', text: 'Keeping appliances longer lowers carbon footprint.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph D confirms this.' },
                  { num: 32, type: 'Yes/No/Not Given', text: 'Most countries banned glued electronics.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Not stated.' },
                  { num: 33, type: 'Matching Information', text: 'Which paragraph mentions benefits for retirees?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E discusses retirees.' },
                  { num: 34, type: 'Matching Information', text: 'Which paragraph mentions right-to-repair laws?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Paragraph F mentions the laws.' },
                  { num: 35, type: 'Summary Completion', text: 'Founded by Martine ______.', inputType: 'text', answer: 'Postma', exp: 'Paragraph B names Postma.' },
                  { num: 36, type: 'Summary Completion', text: 'Campaigning for right-to-______ laws.', inputType: 'text', answer: 'repair', exp: 'Paragraph F says repair.' },
                  { num: 37, type: 'Summary Completion', text: 'New devices use rare ______.', inputType: 'text', answer: 'minerals', exp: 'Paragraph D says minerals.' },
                  { num: 38, type: 'Multiple Choice', text: 'Typical venue?', options: ['A. Malls', 'B. Community halls/libraries', 'C. Factories', 'D. Airports'], answer: 'B', exp: 'Paragraph A states this.' },
                  { num: 39, type: 'Multiple Choice', text: 'How do visitors participate?', options: ['A. Learn alongside volunteers', 'B. Buy new goods', 'C. Ship overseas', 'D. Get vouchers'], answer: 'A', exp: 'Paragraph C confirms this.' },
                  { num: 40, type: 'Multiple Choice', text: 'Goal of right-to-repair laws?', options: ['A. Raise prices', 'B. Accessible spare parts', 'C. Close libraries', 'D. Ban bikes'], answer: 'B', exp: 'Paragraph F confirms this.' }
                ]
              }
            ]
          }
        ],
        listening: [
          {
            id: 'gen-l1',
            title: 'General Listening: Relocation & Workplace Induction',
            transcript: 'Section 1: Agent: Your new apartment lease starts October 1. Monthly rent is $950, and utility bills are separate. Section 2: HR Manager: Staff parking passes are issued at Desk 2 on the ground floor.',
            questions: [
              { num: 1, text: 'What is the monthly rent (in dollars)?', answer: '950', exp: 'Section 1 states $950.' },
              { num: 2, text: 'Which desk issues staff parking passes?', answer: '2', exp: 'Section 2 says Desk 2.' }
            ]
          }
        ],
        writing: [
          {
            id: 'gen-w1',
            label: 'Task 1 (Letter)',
            target: 150,
            prompt: 'Write a semi-formal letter to your landlord reporting a broken heating unit in your apartment and requesting urgent repair.',
            model: 'Dear Mr. Taylor, I am writing to report that the heating unit in Apartment 4B stopped working yesterday evening. Given the cold weather, I would greatly appreciate it if a technician could inspect and repair it as soon as possible.'
          },
          {
            id: 'gen-w2',
            label: 'Task 2 (Essay)',
            target: 250,
            prompt: 'Many people now work remotely from home several days a week. Do the advantages outweigh the disadvantages?',
            model: 'Remote work saves commuting time and increases schedule flexibility, though it can reduce spontaneous teamwork. Overall, with clear communication norms, the benefits outweigh the drawbacks for most employees.'
          }
        ],
        speaking: {
          prompt: 'Part 2 Cue Card: Describe a helpful neighbor or coworker you know well. Explain how you met them, what they do to help others, and why you appreciate them.'
        }
      }
    };

    DATA_BANK.academic.reading = [{
      id: 'acad-reading-original-2026',
      title: 'Academic Reading Paper 1: Water Clocks, Urban Heat & Scientific Models',
      passages: [
        {
          title: 'Passage 1: The Water Clock and the Working Day',
          meta: 'Academic · Paragraphs A–F · Questions 1–13',
          paragraphs: [
            { label: 'A', text: `Before mechanical clocks became common, communities used the movement of the sun, stars and flowing water to organise time. In the eastern Mediterranean, water clocks were already familiar several centuries before the Common Era. A simple vessel released water through a small opening, and marks on its inner wall showed how much time had passed. Such devices did not make time perfectly uniform: the rate of flow changed with water depth, temperature and the shape of the outlet. Nevertheless, they offered something a sundial could not: a way to measure an interval after dark or beneath a roof. Their value lay less in precision than in making duration visible and repeatable. Water was also widely available, and a vessel could be made from materials already used in domestic life. This made the principle adaptable even where specialist metalwork was beyond reach.` },
            { label: 'B', text: `The earliest surviving descriptions suggest that water clocks served practical as well as ceremonial purposes. Officials could use them to limit speeches in public assemblies, while guards might divide a night watch into manageable periods. In some cities, a vessel was refilled at the beginning of a duty and inspected at its end. These uses did not require a clock to identify the hour in the modern sense; it was enough to establish that one person had worked for a longer or shorter interval than another. The device therefore helped turn time into a shared standard. Once a community accepted a particular vessel and procedure, disagreements about the length of a task became easier to settle. In courts, that common measure could support turn-taking, making it possible to give several speakers an agreed opportunity rather than relying on an official's memory.` },
            { label: 'C', text: `Engineers improved the basic design by controlling the water level rather than allowing it to fall freely. In an outflow clock, a float could rise or descend with the water and move a pointer across a scale. A constant-level reservoir, meanwhile, supplied water to a measuring vessel at a steadier rate. Neither arrangement removed every source of error. Sediment could narrow an opening, and a small change in temperature altered the water's viscosity. Craftspeople responded with filters, replaceable outlets and calibration marks. Their solutions reveal a form of experimentation based on repeated observation: the clock was adjusted, compared with a known event and adjusted again. Precision was an achievement of maintenance, not simply of invention. A damaged mark or a poorly levelled vessel could undo the benefits of careful construction, so users needed practical knowledge as well as a working instrument.` },
            { label: 'D', text: `The measurement of night hours posed a further difficulty. Daylight varies with the season, so dividing the period between sunset and sunrise into twelve equal parts produces hours of different lengths across the year. Some ancient systems accepted this seasonal variation because the hours were tied to the daylight cycle. Others sought more regular intervals for administration or astronomy. At an observatory, a water clock could continue to mark elapsed time while clouds hid the stars, but it could not by itself reveal a celestial position. Observers combined timed records with careful sky-watching. The instrument was therefore an aid to astronomical work rather than a replacement for direct observation. A recorded interval helped observers compare repeated appearances, although it did not remove the need to identify the objects in the sky.` },
            { label: 'E', text: `Water clocks also acquired political meaning. A ruler who funded a public timepiece could present the city as orderly and technically capable, and a clock placed in a court or market made official time part of ordinary experience. Yet public access did not necessarily mean public control. Officials might regulate when a market opened, while the people who maintained the clock decided how accurately it ran. In this respect, timekeeping resembled other civic infrastructure: residents benefited from a common service, but its standards reflected decisions made by institutions. The surviving records rarely describe how ordinary users felt about these arrangements, so claims about popular enthusiasm should be treated cautiously. The clock's public position made time visible, but it did not make the authority behind the schedule equally visible to everyone.` },
            { label: 'F', text: `The water clock did not disappear when gears and pendulums became available. In regions where metal was scarce or repair specialists were few, a vessel and a steady supply of water remained serviceable. Later designers also borrowed the principle of controlled flow for measuring short intervals and regulating processes. Its historical importance is consequently not a simple story of an inferior technology being replaced by a superior one. Instead, it shows how societies selected devices according to their purposes, resources and habits. The clock made duration measurable, but its meaning depended on who used it, what task it regulated and how much accuracy that task required. A device that suited a watchman's routine might be inadequate for a fine astronomical calculation, yet both could be appropriate in context.` }
          ],
          questions: [
            { num: 1, type: 'True/False/Not Given', text: 'Water clocks could be used after sunset, unlike sundials.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph A says water clocks could measure intervals after dark, which a sundial could not do.' },
            { num: 2, type: 'True/False/Not Given', text: 'The earliest water clocks measured time with complete accuracy.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Paragraph A explains that flow changed with depth, temperature and outlet shape.' },
            { num: 3, type: 'True/False/Not Given', text: 'Public speakers were sometimes given a fixed interval by a water clock.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Paragraph B says officials used clocks to limit speeches in public assemblies.' },
            { num: 4, type: 'True/False/Not Given', text: 'Most citizens preferred water clocks to sundials.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Paragraph A compares what the devices could do, but gives no evidence about citizens’ preferences.' },
            { num: 5, type: 'Matching Headings', text: 'Choose the correct heading for Paragraph C.', options: ['i. Repair as part of accurate measurement', 'ii. The political use of public clocks', 'iii. Recording a changing night', 'iv. A device for measuring speech'], answer: 'i', exp: 'Paragraph C describes filters, calibration and repeated adjustment as necessary for precision.' },
            { num: 6, type: 'Matching Headings', text: 'Choose the correct heading for Paragraph D.', options: ['i. Repair as part of accurate measurement', 'ii. The political use of public clocks', 'iii. Recording a changing night', 'iv. A device for measuring speech'], answer: 'iii', exp: 'Paragraph D explains seasonal night hours and the use of clocks during astronomical observation.' },
            { num: 7, type: 'Matching Information', text: 'Which paragraph explains how a clock could help resolve disputes about work duration?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'B', exp: 'Paragraph B explains how an agreed vessel and procedure made task durations easier to compare.' },
            { num: 8, type: 'Matching Information', text: 'Which paragraph notes that historical evidence says little about ordinary users’ feelings?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E says surviving records rarely describe ordinary users’ reactions.' },
            { num: 9, type: 'Matching Information', text: 'Which paragraph describes how a float could move a pointer?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'C', exp: 'Paragraph C describes a float connected to a pointer and scale.' },
            { num: 10, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. A sundial could not measure intervals after ______.', inputType: 'text', answer: 'dark', exp: 'Paragraph A states that a water clock could measure time after dark.' },
            { num: 11, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Sediment could narrow the clock’s ______.', inputType: 'text', answer: 'opening', exp: 'Paragraph C identifies a narrowed opening as a source of error.' },
            { num: 12, type: 'Multiple Choice', text: 'Why did astronomical observers use water clocks?', options: ['A. To identify a star without looking at the sky', 'B. To record elapsed time when clouds obscured stars', 'C. To make seasonal hours equal', 'D. To replace all night observations'], answer: 'B', exp: 'Paragraph D says a clock continued marking elapsed time while clouds hid the stars, but did not replace observation.' },
            { num: 13, type: 'Multiple Choice', text: 'What is the writer’s main point about the later history of water clocks?', options: ['A. They remained useful for some settings and purposes', 'B. They were universally banned after gears appeared', 'C. Their accuracy stopped improving', 'D. They were used only in royal courts'], answer: 'A', exp: 'Paragraph F explains that water clocks remained serviceable where resources and needs suited them.' }
          ]
        },
        {
          title: 'Passage 2: Cooling Streets, Measuring People',
          meta: 'Academic · Paragraphs A–F · Questions 14–26',
          paragraphs: [
            { label: 'A', text: `When a city experiences a heatwave, temperature is often described as if it were a single number applying to everyone. Yet a shaded park, a crowded bus stop and a top-floor flat can have markedly different conditions on the same afternoon. Researchers studying urban heat therefore distinguish measurements taken at official weather stations from the temperatures residents encounter along streets and inside homes. The distinction matters because a city may meet a regional safety threshold while some neighbourhoods remain dangerously hot. A research team in the fictional port of Bellhaven set out to understand not only where heat accumulated, but also how people changed their routines in response. The project was commissioned after several summers in which emergency services reported uneven demand across the city. Planners wanted evidence that could guide practical measures, not simply a more detailed colour map.` },
            { label: 'B', text: `The team first combined fixed sensors with short-term mobile readings. Sensors were attached to lamp posts at twelve sites, while volunteers carried calibrated instruments on scheduled walking routes. Measurements were taken at the same times on weekdays and weekends, and researchers recorded shade, surface type and traffic. The method revealed that a broad city average concealed sharp local contrasts: streets with little tree cover stayed warmer after sunset than nearby roads beside a canal. Mobile readings were useful for locating these differences, but they were not treated as a substitute for permanent stations. A passing vehicle, a sudden cloud or a sensor held close to a wall could distort an individual reading. To reduce these effects, volunteers repeated routes and noted unusual conditions in a shared log. The fixed equipment, in turn, allowed the team to check whether a pattern persisted beyond a single walk.` },
            { label: 'C', text: `To find out what the numbers meant in daily life, the researchers interviewed residents in four districts. Some described moving errands to early morning; others kept children indoors or left windows open at night. Several shift workers said that the coolest hours were not available to them because they were commuting or sleeping. These accounts challenged a simple assumption in the original proposal: that residents could adapt merely by choosing a different time to be outdoors. Interviewees also pointed to costs that a temperature map could not show, including the price of a fan and the difficulty of cooling a rented room. The study treated such accounts as evidence about constraints, not as a representative survey of every household. Interviews were conducted in community venues and by telephone, giving people who could not attend a meeting another way to contribute. Researchers recorded recurring themes without claiming that every district had the same experience.` },
            { label: 'D', text: `A second phase tested temporary shade structures at two bus stops. The research team compared surface and air readings before and after the canopies were installed, then asked passengers how comfortable they felt while waiting. The covered stops showed cooler surfaces in direct sun, but the difference in air temperature was modest and varied with wind. Passengers nevertheless reported that waiting felt less harsh because they were no longer exposed to direct sunlight. The researchers cautioned that this short trial could not establish whether a permanent canopy would reduce heat illness across a neighbourhood. It did, however, show why perceived comfort and instrument readings should be measured separately. The trial lasted only several weeks and involved stops with different patterns of use, so it was not designed to compare particular canopy materials. Its modest scale made it a test of method and immediate experience rather than a final evaluation of city policy.` },
            { label: 'E', text: `Residents were not simply recipients of the study. A local advisory group reviewed draft maps and pointed out that two proposed sensor sites were beside locked service yards, where few people walked. Members recommended placing one instrument near a market and another beside a public housing block. This changed the sampling plan and made the results more relevant to everyday routes. Researchers also translated a summary into the languages most commonly spoken in the districts. Participation did not remove disagreements: some residents wanted immediate tree planting, while the team explained that young trees would take years to provide substantial shade and would need reliable watering. The group also raised questions about who would maintain new planting and whether shade could be added near homes without removing parking spaces. These discussions helped the researchers distinguish technical options from decisions requiring public agreement.` },
            { label: 'F', text: `The Bellhaven project concluded that urban heat planning requires several kinds of evidence rather than a single ranking of hot streets. Fixed instruments establish patterns over time; mobile readings locate local variation; interviews reveal who can or cannot adapt; and small trials test possible interventions. None of these methods alone answers every question. A shaded stop may improve comfort without changing a district-wide average, while a citywide temperature fall may leave renters in poorly ventilated homes at risk. The researchers therefore recommended publishing uncertainty alongside maps and repeating measurements after interventions. Their argument was not that measurement should delay action, but that decisions become fairer when planners state what the available evidence can and cannot support. They also proposed checking whether improvements reach people who spend substantial time outdoors, rather than evaluating success only by citywide averages. This follow-up would require cooperation between public-health teams, transport staff and neighbourhood organisations.` }
          ],
          questions: [
            { num: 14, type: 'Yes/No/Not Given', text: 'The Bellhaven researchers considered local experience as well as official temperature figures.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraphs A and C describe the contrast between station figures and residents’ routines and constraints.' },
            { num: 15, type: 'Yes/No/Not Given', text: 'The team regarded mobile readings as more reliable than fixed sensors.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph B says mobile readings helped locate variation but were not a substitute for permanent stations.' },
            { num: 16, type: 'Yes/No/Not Given', text: 'Every shift worker interviewed could change when they travelled.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph C says several shift workers could not use the coolest hours because of work, commuting or sleep.' },
            { num: 17, type: 'Yes/No/Not Given', text: 'The study found that the temporary canopies eliminated heat-related illness.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', exp: 'Paragraph D explicitly says the short trial could not establish an effect on heat illness.' },
            { num: 18, type: 'Matching Information', text: 'Which paragraph describes residents changing the location of proposed sensors?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E says the advisory group proposed moving instruments from service yards to a market and housing block.' },
            { num: 19, type: 'Matching Information', text: 'Which paragraph explains why some individual readings could be distorted?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'B', exp: 'Paragraph B lists passing vehicles, cloud and sensor position as potential distortions.' },
            { num: 20, type: 'Matching Information', text: 'Which paragraph compares recorded temperatures with passengers’ comfort reports?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Paragraph D compares surface and air measurements with passengers’ accounts of comfort.' },
            { num: 21, type: 'Matching Information', text: 'Which paragraph argues for publishing uncertainty and repeating measurements?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Paragraph F recommends publishing uncertainty and taking measurements again after interventions.' },
            { num: 22, type: 'Multiple Choice', text: 'What did the interviews reveal about the assumption that residents could choose when to go outside?', options: ['A. It overlooked work and housing constraints', 'B. It was confirmed by every resident', 'C. It applied only to children', 'D. It was based on indoor sensors'], answer: 'A', exp: 'Paragraph C explains that work schedules, commuting, rent and cooling costs constrained residents’ choices.' },
            { num: 23, type: 'Multiple Choice', text: 'What did the shade-canopy trial demonstrate most clearly?', options: ['A. Air temperature always fell substantially', 'B. Comfort can improve even when air-temperature change is modest', 'C. Trees are unnecessary in cities', 'D. One trial proves a district-wide health benefit'], answer: 'B', exp: 'Paragraph D reports a modest, variable air-temperature change but less direct sun and better reported comfort.' },
            { num: 24, type: 'Multiple Choice', text: 'Why did the advisory group’s involvement matter?', options: ['A. It removed the need for sensors', 'B. It made sampling sites more relevant to residents’ routes', 'C. It guaranteed agreement about planting', 'D. It shortened the heatwave'], answer: 'B', exp: 'Paragraph E says the group moved instruments to places where people actually walked.' },
            { num: 25, type: 'Note Completion', text: 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. Volunteers carried ______ instruments along planned routes.', inputType: 'text', answer: 'calibrated', exp: 'Paragraph B says volunteers carried calibrated instruments on scheduled routes.' },
            { num: 26, type: 'Note Completion', text: 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. Young trees need reliable ______.', inputType: 'text', answer: 'watering', exp: 'Paragraph E notes that young trees need reliable watering.' }
          ]
        },
        {
          title: 'Passage 3: What Counts as a Good Scientific Explanation?',
          meta: 'Academic · Paragraphs A–F · Questions 27–40',
          paragraphs: [
            { label: 'A', text: `A successful scientific explanation is often expected to do two things that appear to conflict: simplify a complicated world and remain faithful to it. A model of a river, a market or a disease cannot include every detail, because then it would be as complex as the thing it represents. Scientists therefore select features they believe matter to a question and set others aside. The resulting account may be useful without being a miniature copy of reality. This raises a philosophical problem: when a model predicts an event accurately, does that show that its picture of the underlying world is true, or only that it is adequate for a particular purpose? The issue is not merely abstract. A model can shape decisions about transport, health or the environment, and those decisions may affect people who never see its equations. Judging an explanation therefore involves asking both what it represents and what work it is being asked to do.` },
            { label: 'B', text: `Consider a map that represents a coastline as a smooth line. At a small scale, this is practical: a traveller can plan a route without seeing every inlet and rock. At a much larger scale, the same line becomes misleading because details omitted earlier now determine whether a boat can pass safely. The map has not suddenly become false; rather, its usefulness depends on the question and scale. Scientific models behave similarly. A model designed to estimate average disease spread may guide broad planning while being unable to predict which individual will become ill. Trouble begins when a result that is reliable for one purpose is treated as an answer to a different question. A population estimate, for instance, cannot be converted into a certain forecast for a particular household without additional evidence. The distinction between a useful approximation and a claim about an individual is easy to overlook when a chart is presented without its assumptions.` },
            { label: 'C', text: `One way to judge a model is to test its predictions against observations it was not built to explain. A climate model, for example, can be compared with later measurements, while a laboratory theory can be challenged by an experiment designed to distinguish it from a rival account. Repeated success increases confidence, but it does not prove that the model contains every mechanism in nature. Observations themselves also require instruments, definitions and decisions about which readings count. For that reason, a useful test is not a view from nowhere; it is a disciplined procedure that makes assumptions visible and allows other researchers to examine them. Independent replication is valuable because it reveals whether a result depends on a particular laboratory or data-handling choice. When a prediction fails, the result may expose a faulty model, an unreliable measurement or an overlooked condition, so researchers must investigate before deciding which part to revise.` },
            { label: 'D', text: `A second criterion is explanatory reach: can the same principles illuminate more than one case? A theory that links falling objects with planetary motion may be more powerful than separate descriptions of each, because it identifies a pattern shared across very different settings. Yet broad reach carries a risk. If a theory is stretched to cover every possible outcome, it may become difficult to test and therefore less informative. Scientists often respond by stating boundary conditions: the circumstances under which a model is expected to work. A limitation is not necessarily a defect; clearly stated limits can make a theory more precise by showing where further explanation is needed. A bridge design, for example, may be dependable only within specified ranges of load and wind. Stating those ranges does not weaken the engineering account; it helps users apply it responsibly and highlights the questions that require another model or further testing.` },
            { label: 'E', text: `Explanations also have social lives. A model used to allocate medical resources or predict flood risk can influence decisions beyond a laboratory, and the people affected may ask which uncertainties were included. Communicating a range of possible outcomes is not an admission that research has failed. It can help decision-makers compare the cost of acting now with the cost of waiting for better evidence. At the same time, uncertainty should not be used to imply that all claims are equally credible. Evidence can strongly favour one explanation over another even when important details remain unsettled. Honest communication therefore requires both proportion and context. Officials need to know whether a range represents ordinary variation, limited data or disagreement between methods, because each calls for a different response. Researchers also have a responsibility to say when a model was not designed to answer the question a public audience is asking.` },
            { label: 'F', text: `The demand for a single, final explanation is understandable, especially when public decisions are urgent. But scientific knowledge often advances through a sequence of models, each answering a question more carefully or exposing a new one. Earlier models may remain useful in limited settings even after a broader account appears. The aim is not to celebrate uncertainty for its own sake, nor to excuse weak reasoning. It is to match the strength of a claim to the evidence, specify the task for which an explanation works and remain prepared to revise it. On this view, scientific understanding is less like a finished portrait than a set of tested instruments whose value depends on how responsibly they are used. Revision is not an admission that earlier work was worthless: it may reflect better measurements, a newly observed condition or a more demanding question. The discipline lies in explaining what changed and why, rather than presenting each new account as the final word.` }
          ],
          questions: [
            { num: 27, type: 'Yes/No/Not Given', text: 'A model that predicts accurately must be a complete copy of reality.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph A says models omit details and may be useful without being miniature copies of reality.' },
            { num: 28, type: 'Yes/No/Not Given', text: 'A map’s usefulness may depend on the scale at which it is used.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph B contrasts the practical small-scale map with its misleading use at a larger scale.' },
            { num: 29, type: 'Yes/No/Not Given', text: 'Repeated successful tests prove that a model includes every natural mechanism.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph C says repeated success increases confidence but does not prove the model includes every mechanism.' },
            { num: 30, type: 'Yes/No/Not Given', text: 'The writer believes every scientific model should be abandoned as soon as a newer one appears.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph F says earlier models can remain useful in limited settings.' },
            { num: 31, type: 'Matching Headings', text: 'Choose the correct heading for Paragraph A.', options: ['i. Communicating uncertainty in public decisions', 'ii. The tension between simplicity and fidelity', 'iii. Setting useful limits on a theory', 'iv. Testing beyond familiar observations'], answer: 'ii', exp: 'Paragraph A introduces the conflict between simplifying a subject and representing it faithfully.' },
            { num: 32, type: 'Matching Headings', text: 'Choose the correct heading for Paragraph D.', options: ['i. Communicating uncertainty in public decisions', 'ii. The tension between simplicity and fidelity', 'iii. Setting useful limits on a theory', 'iv. Testing beyond familiar observations'], answer: 'iii', exp: 'Paragraph D discusses explanatory reach, the risk of overextension and explicit boundary conditions.' },
            { num: 33, type: 'Matching Information', text: 'Which paragraph warns that a result for one purpose may be misused for another?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'B', exp: 'Paragraph B says a model reliable for one purpose can be mistaken for an answer to a different question.' },
            { num: 34, type: 'Matching Information', text: 'Which paragraph says observations depend on instruments and definitions?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'C', exp: 'Paragraph C notes that observations require instruments, definitions and decisions about readings.' },
            { num: 35, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Models are judged by tests and by their explanatory ______.', inputType: 'text', answer: 'reach', exp: 'Paragraph D names explanatory reach as a second criterion for judging a model.' },
            { num: 36, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Scientists state ______ conditions to identify where a model should work.', inputType: 'text', answer: 'boundary', exp: 'Paragraph D says scientists state boundary conditions for the circumstances in which a model is expected to work.' },
            { num: 37, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Earlier models may remain useful in ______ settings.', inputType: 'text', answer: 'limited', exp: 'Paragraph F says earlier models may remain useful in limited settings.' },
            { num: 38, type: 'Multiple Choice', text: 'Why might a smooth coastline on a map become misleading?', options: ['A. The map has no scale', 'B. Details omitted at one scale may matter at another', 'C. Coastlines never change', 'D. Travellers cannot use maps'], answer: 'B', exp: 'Paragraph B explains that omitted inlets and rocks matter when the map is viewed at a larger scale.' },
            { num: 39, type: 'Multiple Choice', text: 'What is the danger of stretching a theory to cover every possible outcome?', options: ['A. It becomes difficult to test', 'B. It predicts too precisely', 'C. It loses all boundary conditions', 'D. It makes observations unnecessary'], answer: 'A', exp: 'Paragraph D says a theory covering every outcome may become difficult to test and less informative.' },
            { num: 40, type: 'Multiple Choice', text: 'Which best expresses the writer’s view of scientific understanding?', options: ['A. It should end in one unquestionable portrait', 'B. It advances through tested explanations used within their limits', 'C. It is impossible to improve', 'D. It should avoid public decisions'], answer: 'B', exp: 'Paragraph F presents knowledge as a sequence of tested models whose claims should match evidence and purpose.' }
          ]
        }
      ]
    }];

    DATA_BANK.general.reading = [{
      id: 'general-reading-original-2026',
      title: 'General Training Reading Paper 1: Community Services, Workplace Guide & Repair',
      passages: [
        {
          title: 'Section 1: Community Information',
          meta: 'General Training · Six everyday texts · Questions 1–14',
          paragraphs: [
            { label: 'A', text: `HARBORVIEW LIBRARY — STUDY ROOMS. Small rooms are free for library members and may be booked online up to five days ahead. A booking lasts 90 minutes; if you arrive more than ten minutes late, staff may release the room. Ask at the desk for the key. Food is not permitted, but drinks in closed containers are welcome. The library is open until 8 p.m. Monday to Thursday and 5 p.m. on Friday. Weekend opening hours remain unchanged during the current renovation.` },
            { label: 'B', text: `NORTHSIDE COMMUNITY CLINIC — NEW PATIENTS. Please bring photo identification and a list of medicines to your first appointment. The clinic accepts walk-ins from 8 to 10 a.m. on weekdays, subject to availability; booked appointments take priority. Cancellations should be made by telephone at least four hours beforehand. There is no charge for changing an appointment, although missed appointments may delay a future booking. The pharmacy beside reception closes at 6 p.m.` },
            { label: 'C', text: `RIVERSIDE BUS NOTICE. From 12 May, buses on Route 6 will use temporary stop C outside the sports centre while bridge repairs continue. Buses will leave the stop at the usual times, but the journey may take up to 12 minutes longer in the evening. Passengers needing step-free access should use the marked boarding point beside the ticket machine. The change is expected to last until the end of June. Route 8 is not affected.` },
            { label: 'D', text: `MEADOWS LEISURE CENTRE — MEMBERSHIPS. A monthly adult pass costs £38 and includes the fitness room and public swimming sessions. A locker is available for a refundable £5 key deposit. Members may cancel by giving 14 days’ notice before the next payment date. Induction appointments are required before using the weights area and can be booked at reception. Children under 16 must be accompanied by an adult in the pool.` },
            { label: 'E', text: `GREEN LANE ADULT LEARNING. The evening computer course begins on 3 September and meets on Tuesdays for six weeks, from 6:30 to 8 p.m. The fee is £48, including printed materials; learners should bring their own laptop if they have one. Places are limited to twelve. A free introductory session will be held on 27 August, but attendance at that session does not reserve a place on the full course. Register online or at the centre desk.` },
            { label: 'F', text: `OLD TOWN FARMERS’ MARKET. Open Saturday, 8 a.m. to 1 p.m., in the covered square beside the museum. Stalls sell seasonal vegetables, bread, plants and handmade household goods. The cash machine inside the museum is unavailable during renovations, so visitors are advised to bring cash; several traders accept contactless payment. Dogs are welcome on leads. The market moves to the school hall only during severe weather, with a notice posted on the council website by 7 a.m.` }
          ],
          questions: [
            { num: 1, type: 'True/False/Not Given', text: 'Library study rooms can be reserved five days in advance.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Text A says rooms may be booked up to five days ahead.' },
            { num: 2, type: 'True/False/Not Given', text: 'A late library visitor can keep a room regardless of when they arrive.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Text A says staff may release the room after a visitor is more than ten minutes late.' },
            { num: 3, type: 'True/False/Not Given', text: 'The clinic charges patients for changing appointments.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Text B states there is no charge for changing an appointment.' },
            { num: 4, type: 'True/False/Not Given', text: 'Route 6 will take longer during evening travel while the bridge is repaired.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Text C warns that the journey may take up to 12 minutes longer in the evening.' },
            { num: 5, type: 'True/False/Not Given', text: 'The adult learning computer course provides laptops for every student.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Text E asks learners to bring their own laptop if they have one; it does not promise one for each student.' },
            { num: 6, type: 'Matching Information', text: 'Which text gives instructions for step-free boarding?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'C', exp: 'Text C identifies the marked step-free boarding point beside the ticket machine.' },
            { num: 7, type: 'Matching Information', text: 'Which text describes a refundable key deposit?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'D', exp: 'Text D says the locker key requires a refundable £5 deposit.' },
            { num: 8, type: 'Matching Information', text: 'Which text gives a warning about market arrangements in severe weather?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Text F says the market moves indoors during severe weather and where to find confirmation.' },
            { num: 9, type: 'Note Completion', text: 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. Clinic patients should bring photo identification and a list of ______.', inputType: 'text', answer: 'medicines', exp: 'Text B asks new patients to bring a list of medicines.' },
            { num: 10, type: 'Note Completion', text: 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. The leisure-centre adult pass costs £______ each month.', inputType: 'text', answer: '38', exp: 'Text D gives the monthly adult-pass price as £38.' },
            { num: 11, type: 'Note Completion', text: 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. The computer course meets on ______ evenings.', inputType: 'text', answer: 'Tuesdays', exp: 'Text E says the six-week course meets on Tuesdays.' },
            { num: 12, type: 'Multiple Choice', text: 'How long does a library room booking last?', options: ['A. 45 minutes', 'B. 60 minutes', 'C. 90 minutes', 'D. 2 hours'], answer: 'C', exp: 'Text A states that a booking lasts 90 minutes.' },
            { num: 13, type: 'Multiple Choice', text: 'Which bus route is unaffected by the bridge work?', options: ['A. Route 4', 'B. Route 6', 'C. Route 8', 'D. Route 12'], answer: 'C', exp: 'Text C explicitly says Route 8 is not affected.' },
            { num: 14, type: 'Multiple Choice', text: 'When will the market move to the school hall?', options: ['A. Every Saturday', 'B. Only in severe weather', 'C. Whenever cash is unavailable', 'D. During all renovations'], answer: 'B', exp: 'Text F says it moves to the school hall only during severe weather.' }
          ]
        },
        {
          title: 'Section 2: Staff Handbook and Workplace Procedures',
          meta: 'General Training · Three workplace texts · Questions 15–27',
          paragraphs: [
            { label: 'A', text: `FLEXIBLE WORKING — STAFF GUIDE. Employees who have completed a three-month induction may request up to two remote-working days each week. Requests are reviewed by the line manager and must identify how team cover will be maintained. Wednesday is the shared office day for all departments; staff should attend in person unless an adjustment has been agreed. A remote day is not an additional day of leave, and employees remain responsible for being reachable during their normal contracted hours. New starters may discuss future arrangements with their manager, but the policy does not grant remote work automatically during induction.` },
            { label: 'B', text: `WORKPLACE SAFETY AND INCIDENTS. Keep fire exits and marked walkways clear at all times. Report a spill or damaged equipment to the facilities desk immediately; do not attempt to repair electrical items yourself. First-aid kits are kept beside the ground-floor reception desk and in the second-floor staff kitchen. In an evacuation, use the nearest safe stairwell and assemble in the public garden across Mill Street. A trained fire marshal will check attendance. Visitors must be accompanied out of the building, and no one should re-enter until the duty manager gives permission.` },
            { label: 'C', text: `LEAVE, EXPENSES AND DEVELOPMENT. Full-time staff receive 22 days of paid annual leave each calendar year, excluding public holidays. Requests for more than three consecutive working days should be submitted at least 15 days in advance; approval depends on team cover. Itemised business-expense claims must be filed within 30 days and are normally reimbursed within ten working days after approval. Each employee may claim up to £600 annually for an approved professional course. The employee’s manager must approve the course before enrolment, and proof of attendance is required before reimbursement.` }
          ],
          questions: [
            { num: 15, type: 'True/False/Not Given', text: 'Employees can request remote work after completing induction.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Text A allows a request after the three-month induction.' },
            { num: 16, type: 'True/False/Not Given', text: 'Every employee may work remotely on Wednesdays without permission.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Text A sets Wednesday as the shared office day unless an adjustment is agreed.' },
            { num: 17, type: 'True/False/Not Given', text: 'The fire marshal gives permission before staff re-enter after an evacuation.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', exp: 'Text B says the duty manager, not the fire marshal, gives permission to re-enter.' },
            { num: 18, type: 'True/False/Not Given', text: 'Employees must submit an expense claim within 30 days.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', exp: 'Text C requires itemised claims to be filed within 30 days.' },
            { num: 19, type: 'Matching Information', text: 'Which text explains how remote-work requests are assessed?', options: ['A', 'B', 'C'], answer: 'A', exp: 'Text A says line managers review requests and consider team cover.' },
            { num: 20, type: 'Matching Information', text: 'Which text gives the location of first-aid kits?', options: ['A', 'B', 'C'], answer: 'B', exp: 'Text B lists the reception desk and second-floor staff kitchen.' },
            { num: 21, type: 'Matching Information', text: 'Which text describes the evidence needed for a course reimbursement?', options: ['A', 'B', 'C'], answer: 'C', exp: 'Text C requires prior manager approval and proof of attendance.' },
            { num: 22, type: 'Note Completion', text: 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. The shared in-person office day is ______.', inputType: 'text', answer: 'Wednesday', exp: 'Text A names Wednesday as the shared office day.' },
            { num: 23, type: 'Note Completion', text: 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. Staff assemble in the public garden across ______.', inputType: 'text', answer: 'Mill Street', exp: 'Text B gives the assembly point as the public garden across Mill Street.' },
            { num: 24, type: 'Note Completion', text: 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. The annual course allowance is £______ per employee.', inputType: 'text', answer: '600', exp: 'Text C sets the professional-course allowance at £600 annually.' },
            { num: 25, type: 'Multiple Choice', text: 'How many paid annual-leave days do full-time staff receive?', options: ['A. 15', 'B. 20', 'C. 22', 'D. 30'], answer: 'C', exp: 'Text C states 22 paid days, excluding public holidays.' },
            { num: 26, type: 'Multiple Choice', text: 'What should an employee do if electrical equipment is damaged?', options: ['A. Repair it personally', 'B. Report it to the facilities desk', 'C. Move it to the stairwell', 'D. Wait until the weekly inspection'], answer: 'B', exp: 'Text B says to report damaged equipment immediately and not to repair electrical items yourself.' },
            { num: 27, type: 'Multiple Choice', text: 'When should a course be approved?', options: ['A. Before enrolment', 'B. After the final examination', 'C. At the end of the calendar year', 'D. Only after reimbursement'], answer: 'A', exp: 'Text C requires the manager to approve the course before enrolment.' }
          ]
        },
        {
          title: 'Section 3: The Quiet Value of Repairing Things',
          meta: 'General Training · General-interest article · Paragraphs A–F · Questions 28–40',
          paragraphs: [
            { label: 'A', text: `A broken toaster or a coat with a loose seam can seem like a minor inconvenience, yet the usual response is increasingly to replace rather than repair. Shops make new goods easy to buy, while replacement parts and repair advice may be difficult to find. The decision is not always careless: a repair can cost more than a modest appliance, and an unreliable device may be unsafe. But when an object is discarded simply because its fault is unfamiliar, a useful set of skills and materials leaves the household. Community repair groups have begun to challenge that habit by treating maintenance as a shared activity rather than a specialist service. The idea is not to preserve every possession indefinitely, but to make a considered choice before an item is thrown away. This small pause can reveal whether the problem is simple, whether a part is available and whether professional help is needed.` },
            { label: 'B', text: `These groups take many forms. Some hold monthly sessions in libraries; others meet in school workshops or neighbourhood halls. Visitors bring an item and work beside a volunteer who has experience with sewing, bicycles, small electronics or furniture. The arrangement is deliberately different from a conventional repair counter: the owner is encouraged to watch, ask questions and, where safe, take part. Organisers often limit the number of items each person can bring because a session depends on volunteer time and available tools. Not every object can be restored, and responsible groups explain when a repair is unsafe or uneconomic rather than promising a successful outcome. Some groups ask visitors to describe the fault when booking, which helps organisers prepare suitable tools and match each item with a volunteer.` },
            { label: 'C', text: `The educational benefit may be more lasting than the repaired object. A visitor who learns how to replace a zip or clean a bicycle chain can apply that knowledge later without waiting for another event. Volunteers also learn from one another; an electrician may have no experience with textiles, while a skilled stitcher may be unfamiliar with appliance testing. This exchange does not turn an occasional participant into a qualified technician, and organisers make clear that complex electrical work belongs with trained professionals. Still, a basic understanding of how objects are assembled can make consumers more confident about asking for repairs and more attentive to how they use what they own. Some participants return with a different item and a better question, while others simply pass a technique to family members.` },
            { label: 'D', text: `Environmental arguments for repair are persuasive but need qualification. Producing a new device requires materials, energy and transport, so extending the life of a serviceable product can avoid some of those costs. Yet an old refrigerator that consumes excessive electricity may have a larger impact in use than a newer efficient model. The answer depends on the product, its condition and the energy system in which it operates. Repair groups therefore tend to focus on keeping suitable goods in use, not on declaring that replacement is always wrong. Their practical contribution is to make the options visible: a person can compare repair, continued use and responsible recycling instead of assuming that disposal is the only choice. The comparison can be difficult because manufacturing data are not always available to householders.` },
            { label: 'E', text: `There are social benefits as well. People who attend a repair session may meet neighbours they would otherwise pass on the street, and the work gives conversation a natural focus. For someone on a limited income, a free diagnosis can be valuable even if the group cannot provide a lasting fix. Older residents may share techniques that are rarely taught formally, while younger participants bring familiarity with newer devices. Such meetings can build trust, but they do not automatically solve isolation or poverty. Their scale is modest, and their success depends on accessible venues, patient volunteers and a culture in which asking for help carries no embarrassment. Organisers often make the atmosphere deliberately welcoming, offering tea and allowing visitors to watch before deciding to participate.` },
            { label: 'F', text: `The greatest obstacle is often not a lack of willingness but the design of products and the organisation of repair. Glued cases, unavailable components and software that stops working after an update can make a simple fault impossible to address. Some manufacturers publish manuals and sell parts; others restrict access, sometimes for safety reasons and sometimes to protect commercial interests. Local groups can demonstrate demand for repair, but they cannot compel companies to redesign goods. Supporters argue for clearer repair information, durable product standards and affordable parts. Whether or not policy changes follow, the groups have already altered the question people ask: not only what should be bought next, but what knowledge and cooperation would allow an existing object to serve longer.` }
          ],
          questions: [
            { num: 28, type: 'Yes/No/Not Given', text: 'The writer accepts that replacing an appliance can sometimes be the safer choice.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', exp: 'Paragraph A says replacement may be justified when a device is unreliable or unsafe.' },
            { num: 29, type: 'Yes/No/Not Given', text: 'Repair groups guarantee that every item brought to a session will be fixed.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph B says not every object can be restored and responsible groups do not promise success.' },
            { num: 30, type: 'Yes/No/Not Given', text: 'The writer believes attending a repair session qualifies a person to carry out complex electrical work.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph C distinguishes basic learning from qualified technical work.' },
            { num: 31, type: 'Yes/No/Not Given', text: 'Repair is environmentally preferable in every case.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', exp: 'Paragraph D explains that an old, inefficient refrigerator may have greater use-phase impact than a new model.' },
            { num: 32, type: 'Matching Information', text: 'Which paragraph gives examples of different venues for repair groups?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'B', exp: 'Paragraph B mentions libraries, school workshops and neighbourhood halls.' },
            { num: 33, type: 'Matching Information', text: 'Which paragraph discusses barriers created by product design and restricted parts?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'F', exp: 'Paragraph F describes glued cases, unavailable components and restricted repair information.' },
            { num: 34, type: 'Matching Information', text: 'Which paragraph describes the value of a diagnosis for someone with limited income?', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 'E', exp: 'Paragraph E says a free diagnosis can help a person on a limited income even without a lasting fix.' },
            { num: 35, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Visitors learn by working beside an experienced ______.', inputType: 'text', answer: 'volunteer', exp: 'Paragraph B says visitors work beside a volunteer experienced in a relevant skill.' },
            { num: 36, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. A basic repair session does not make someone a qualified ______.', inputType: 'text', answer: 'technician', exp: 'Paragraph C says occasional participation does not make someone a qualified technician.' },
            { num: 37, type: 'Summary Completion', text: 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. The environmental effect depends partly on the energy used while a product is in ______.', inputType: 'text', answer: 'use', exp: 'Paragraph D compares the impact of manufacturing with the electricity an appliance uses in service.' },
            { num: 38, type: 'Multiple Choice', text: 'Why do organisers sometimes limit the number of items each visitor may bring?', options: ['A. To protect the sale of new goods', 'B. Because tools and volunteer time are limited', 'C. To prevent visitors from asking questions', 'D. Because all repairs require specialists'], answer: 'B', exp: 'Paragraph B says sessions depend on available tools and volunteer time.' },
            { num: 39, type: 'Multiple Choice', text: 'What is the writer’s main qualification of the social benefits of repair groups?', options: ['A. They can build connections but cannot by themselves solve larger problems', 'B. They are useful only to older residents', 'C. They remove the need for public services', 'D. They prevent people from meeting neighbours'], answer: 'A', exp: 'Paragraph E values contact and trust while stating that the groups do not automatically solve isolation or poverty.' },
            { num: 40, type: 'Multiple Choice', text: 'What change in thinking does the writer associate with repair groups?', options: ['A. Asking how an existing object might remain useful', 'B. Buying the most expensive product available', 'C. Avoiding all new technology', 'D. Treating every discarded item as recyclable'], answer: 'A', exp: 'Paragraph F says people increasingly ask what knowledge and cooperation could help an object serve longer.' }
          ]
        }
      ]
    }];

    function readingQuestion(num, type, text, answer, source, explanation, options, inputType) {
      return {
        num,
        type,
        text,
        answer,
        exp: `${source}: ${explanation}`,
        ...(options ? { options } : {}),
        ...(inputType ? { inputType } : {})
      };
    }

    DATA_BANK.academic.reading.push({
      id: 'acad-reading-original-2026-2',
      title: 'Academic Reading Paper 2: Mapping the Deep Sea, Seed Banks & Collective Memory',
      passages: [
        {
          title: 'Passage 1: Charting a Moving Seafloor',
          meta: 'Academic · Paragraphs A–F · Questions 1–13',
          paragraphs: [
            { label: 'A', text: `For centuries, sailors described dangerous stretches of ocean by recording the depth beneath a vessel. Early soundings used a weighted line lowered by hand, a method that worked in shallow water but became slow and unreliable far offshore. Modern seabed mapping still depends on measuring depth, yet its purpose is broader: researchers seek a continuous picture of ridges, valleys and sediments that ships cannot see. Such maps support navigation, geological research and the placement of underwater cables. The ocean floor is not a fixed surface, either. Sediment shifts, volcanic activity alters slopes and currents uncover or bury features, so a chart represents observations made at a particular time rather than a permanent portrait. For a harbour authority, a chart may need only enough detail for safe approach, whereas a geologist may require much finer measurements across a ridge.` },
            { label: 'B', text: `A multibeam sonar system sends sound pulses towards the seabed and records the echoes returning to an array of receivers. Because the beams spread across a wide angle, one pass can measure a strip of terrain rather than a single line. The time taken for an echo to return gives an estimate of depth, while its direction helps locate the point from which it bounced. Vessel motion, water temperature and salinity affect the calculation, so survey teams combine sonar with positioning instruments and measurements of sound speed. Corrections are applied throughout a voyage; a sophisticated instrument cannot compensate for poor knowledge of the conditions through which its signal travels. On a long voyage, crews also check that positioning instruments and sonar clocks share a time reference, since a small offset can displace an entire track.` },
            { label: 'C', text: `The data produced by a survey initially resemble a dense cloud of points, not a finished map. Analysts remove readings caused by bubbles, passing animals or equipment faults, then compare adjacent tracks for inconsistencies. A gap may result from rough seas, a narrow survey line or an object that obstructed the signal. Teams sometimes return to collect additional measurements, but revisiting a site is expensive and may be unsafe in difficult weather. In other cases, they mark uncertainty on the final chart rather than filling a gap with an unsupported estimate. That distinction matters: a clean-looking image can suggest confidence that the underlying measurements do not justify. Retaining raw values and reasons for rejection lets another analyst judge whether the cleaned surface depends on defensible choices rather than unexplained editing.` },
            { label: 'D', text: `Researchers use the mapped shape of the seabed to investigate processes that are difficult to observe directly. Long, parallel ridges may indicate the movement of tectonic plates, while channels can record where dense sediment once flowed down a continental slope. These interpretations are not read automatically from a colour image. Scientists compare shape with rock samples, seismic records and measurements from other instruments, and rival explanations may remain possible. A map therefore acts as evidence within an argument, rather than as an explanation on its own. Its value lies in directing attention towards questions that can then be tested with other methods. A channel's apparent direction may suggest a current, but sediment samples are needed to distinguish that account from a landslide deposit.` },
            { label: 'E', text: `A detailed survey can also reveal terrain that has cultural importance. In one coastal region, mapping identified a series of low mounds close to an old shipping route. Archaeologists later found that some contained timbers and cargo associated with historic vessels, although sonar alone could not establish their age or origin. Local fishing communities helped identify which locations were already known and which areas should not be disturbed. Their participation changed the survey plan: instruments were directed away from active fishing grounds during the busiest season. The case showed that access to data does not remove the need to consult people whose livelihoods and history are connected to the area. When maps become public, limits on sensitive archaeological coordinates may protect sites from unregulated visits while still allowing broad scientific comparison.` },
            { label: 'F', text: `The greatest obstacle to a complete global seabed map is not simply a shortage of capable instruments. Mapping remote areas costs money, vessels and trained staff, and different nations collect data to different standards. A shared grid can help combine records, but older surveys may be too coarse to align precisely with newer ones. International projects have begun to publish compatible measurements and metadata describing how they were gathered. This work rarely attracts the drama of a new discovery, yet it makes comparisons possible and prevents users from mistaking a patchwork of uneven observations for a uniformly precise map. Shipping agencies may prioritise busy routes, while researchers prefer remote habitats, so a shared map does not remove disagreement over which gaps matter most.` }
          ],
          questions: [
            readingQuestion(1, 'True/False/Not Given', 'Hand-lowered weighted lines were effective for measuring depth far offshore.', 'FALSE', 'Paragraph A', 'The method worked in shallow water but became slow and unreliable offshore.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(2, 'True/False/Not Given', 'A seabed chart can become outdated as underwater conditions change.', 'TRUE', 'Paragraph A', 'The passage notes that sediment and volcanic activity alter the floor, making a chart time-specific.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(3, 'True/False/Not Given', 'Every multibeam sonar survey is conducted at night.', 'NOT GIVEN', 'Paragraph B', 'The passage describes survey equipment and corrections but gives no survey schedule.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(4, 'Matching Headings', 'Choose the correct heading for Paragraph C.', 'ii', 'Paragraph C', 'It explains how analysts clean point data and handle gaps and uncertainty.', ['i. Cooperation over a culturally important site', 'ii. From raw readings to a cautious chart', 'iii. Interpreting landforms with other evidence', 'iv. The cost of comparing global records']),
            readingQuestion(5, 'Matching Headings', 'Choose the correct heading for Paragraph D.', 'iii', 'Paragraph D', 'It describes using mapped landforms alongside samples and other records to test interpretations.', ['i. Cooperation over a culturally important site', 'ii. From raw readings to a cautious chart', 'iii. Interpreting landforms with other evidence', 'iv. The cost of comparing global records']),
            readingQuestion(6, 'Matching Information', 'Which paragraph explains how water properties affect depth calculations?', 'B', 'Paragraph B', 'It says temperature and salinity affect sound speed and the depth calculation.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(7, 'Matching Information', 'Which paragraph gives an example of a survey plan changed after local consultation?', 'E', 'Paragraph E', 'Fishing communities influenced when and where instruments were used.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(8, 'Matching Information', 'Which paragraph warns that a polished visual may overstate certainty?', 'C', 'Paragraph C', 'It cautions that a clean-looking image can conceal unsupported estimates.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(9, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. The echo’s return time provides an estimate of ______.', 'depth', 'Paragraph B', 'The time taken for an echo to return gives an estimate of depth.', undefined, 'text'),
            readingQuestion(10, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. Analysts may label a data gap with ______ rather than inventing a value.', 'uncertainty', 'Paragraph C', 'The passage says teams mark uncertainty instead of filling gaps with unsupported estimates.', undefined, 'text'),
            readingQuestion(11, 'Multiple Choice', 'Why is sonar not enough to explain a seabed feature?', 'B', 'Paragraph D', 'The map is evidence, but researchers compare it with samples and other measurements.', ['A. Sonar records only surface weather', 'B. Its shapes need to be tested against other evidence', 'C. Sonar cannot detect any slopes', 'D. The ocean floor never changes']),
            readingQuestion(12, 'Multiple Choice', 'What did local fishing communities contribute to the coastal survey?', 'C', 'Paragraph E', 'They identified known locations and influenced the timing and location of survey work.', ['A. They calibrated the sonar array', 'B. They dated all the cargo', 'C. They identified sites and helped avoid busy fishing grounds', 'D. They supplied a replacement research vessel']),
            readingQuestion(13, 'Multiple Choice', 'What is the main purpose of publishing survey methods with shared data?', 'A', 'Paragraph F', 'Compatible measurements and metadata allow comparisons without treating uneven records as equally precise.', ['A. To make records comparable and clarify their quality', 'B. To remove the need for future surveys', 'C. To limit maps to one nation', 'D. To hide older observations'])
          ]
        },
        {
          title: 'Passage 2: Keeping Seeds for an Uncertain Future',
          meta: 'Academic · Paragraphs A–F · Questions 14–26',
          paragraphs: [
            { label: 'A', text: `A seed bank is sometimes imagined as a vault in which every plant can be preserved indefinitely. In practice, it is a working collection whose contents must be gathered, dried, stored and periodically tested. The aim is to retain genetic variation that may be useful for research, restoration or future agriculture. Seeds from a single crop variety can differ in their responses to drought, pests and soil, and those differences may become important when conditions change. A bank therefore tries to preserve samples from many populations, not merely the most productive plants. Its collection is valuable only if the stored material remains alive and its origin is documented accurately. The collection is not a catalogue of perfect specimens: damaged seeds and incomplete records can still be useful if curators describe their condition honestly. This also enables later teams to compare samples collected decades apart without confusing a change in seed quality with a change in storage conditions.` },
            { label: 'B', text: `Collectors first decide where and when to gather. A population may ripen unevenly, so taking seeds from only a few mature plants could miss much of its variation. Teams spread collection across a site and record the date, habitat and approximate number of plants sampled. They avoid removing a large share of the seed available to local wildlife or natural regeneration. These precautions can make an expedition slower, particularly when a plant grows in remote terrain. Yet a generous collection from one convenient location is not necessarily a representative one. Sampling design determines what kinds of future research the material can support. For species that produce seed irregularly, a return visit in another season may be necessary, and permission from land managers can shape which populations are reachable. Collectors may also revisit a population after a poor harvest, but they must balance the value of a larger sample against disturbance to the site.` },
            { label: 'C', text: `After collection, seeds are cleaned and dried under controlled conditions. Moisture encourages fungi and can accelerate ageing, while excessive heat damages the embryo. Many orthodox seeds tolerate drying and low temperatures, but some species lose viability when treated this way. Such exceptions require different methods, including storage in living field collections or the preservation of tissue in liquid nitrogen. The distinction is important because there is no single storage recipe suited to every plant. Curators identify the likely seed behaviour before choosing a method, and they record any uncertainty rather than assuming that a familiar procedure is universally safe. When a species is poorly understood, small pilot trials can reveal whether it tolerates drying before a large collection is committed to long-term storage. The protocol is documented so that another bank can repeat the test and compare how different seed lots respond to the same treatment.` },
            { label: 'D', text: `A stored sample is not considered secure merely because its container remains sealed. Curators periodically remove a small portion and test whether it germinates. If the proportion of living seeds falls below a threshold, staff may grow plants and collect fresh seed, a process called regeneration. This safeguards a collection but introduces a risk: a few plants may contribute disproportionately to the next generation, shifting the genetic make-up of the sample. Banks reduce this danger by growing enough individuals and carefully balancing which plants are allowed to reproduce. Even so, regeneration cannot be treated as a routine act without consequences. The threshold is set to prompt action before too many seeds die, but it cannot guarantee that every genetic feature remains represented after renewal. A germination result is interpreted alongside the number tested, because a small trial gives a less stable estimate than a larger sample.` },
            { label: 'E', text: `The information attached to a sample can be as important as the seeds. A record may include the collector, location, elevation, soil and local weather at the time of collection. If a label is separated from its record, researchers may still germinate the seed but cannot confidently interpret where it came from. Digital catalogues make records easier to search, yet different institutions do not always use identical terms or coordinates. Several networks have developed shared formats so that researchers can compare collections and request material across borders. Standardisation improves access, provided it does not erase the local names and knowledge that help explain a plant’s history. When older records use unfamiliar place names, curators may consult local maps or collectors' notebooks before translating them into a modern digital catalogue. Shared identifiers help researchers locate records, while descriptive notes preserve context that cannot be reduced to a coordinate alone.` },
            { label: 'F', text: `Seed banks cannot substitute for living habitats. They preserve a sample of genetic possibilities, but they do not maintain the relationships between plants, pollinators, soil organisms and climate. Nor can stored material help a community that lacks the land or resources to grow it. Conservation planners therefore combine storage with protected habitats, botanical gardens and collaboration with farmers who continue to cultivate local varieties. The best strategy is not a choice between a frozen collection and a field. Each protects something different, and their value increases when records, research and practical access connect them. Access rules matter as well: some communities expect to be consulted before samples connected to their heritage are used in commercial research. For this reason, access agreements may specify both how material can be shared and how a community should be credited.` }
          ],
          questions: [
            readingQuestion(14, 'Yes/No/Not Given', 'The writer regards a seed bank as a collection that needs active maintenance.', 'YES', 'Paragraph A', 'The passage describes gathering, testing and renewing stored seeds.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(15, 'Yes/No/Not Given', 'Collectors should take as many seeds as possible from each location.', 'NO', 'Paragraph B', 'They avoid removing a large share needed for wildlife or natural regeneration.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(16, 'Yes/No/Not Given', 'All plant species can be stored safely using the same drying method.', 'NO', 'Paragraph C', 'Some seeds lose viability when dried, so storage methods differ by species.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(17, 'Yes/No/Not Given', 'Digital catalogues have eliminated all differences between institutions’ records.', 'NO', 'Paragraph E', 'The text notes that institutions do not always use identical terms or coordinates.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(18, 'Matching Information', 'Which paragraph describes how a stored sample may be replenished?', 'D', 'Paragraph D', 'It explains germination testing and regeneration from newly grown plants.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(19, 'Matching Information', 'Which paragraph describes the risks of collecting from too few plants?', 'B', 'Paragraph B', 'It warns that a small sample can miss population variation.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(20, 'Matching Information', 'Which paragraph explains why stored seeds cannot conserve an entire ecosystem?', 'F', 'Paragraph F', 'It says a collection does not preserve relationships among species and habitat.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(21, 'Multiple Choice', 'Why may regeneration alter a stored sample?', 'C', 'Paragraph D', 'If only a few plants contribute, their traits may become overrepresented in the next generation.', ['A. Containers become impossible to seal', 'B. Germination tests destroy every seed', 'C. Some plants may contribute disproportionately', 'D. Seed labels are replaced by new names']),
            readingQuestion(22, 'Multiple Choice', 'What is one benefit of shared catalogue formats?', 'A', 'Paragraph E', 'Common formats make collections easier to compare and request across institutions.', ['A. They help researchers compare and request material', 'B. They remove the need for collection records', 'C. They guarantee that every seed will germinate', 'D. They replace local conservation work']),
            readingQuestion(23, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. Moisture can encourage ______ in stored seeds.', 'fungi', 'Paragraph C', 'The passage says moisture encourages fungi.', undefined, 'text'),
            readingQuestion(24, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. A germination test checks whether stored seeds remain ______.', 'alive', 'Paragraph D', 'Curators test whether seeds are still alive.', undefined, 'text'),
            readingQuestion(25, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. A sample record can include soil and local ______.', 'weather', 'Paragraph E', 'The record may include local weather at collection time.', undefined, 'text'),
            readingQuestion(26, 'Multiple Choice', 'Which approach does the writer support?', 'D', 'Paragraph F', 'The conclusion favours combining storage with habitats, gardens and continued cultivation.', ['A. Replace habitats with storage', 'B. Store only commercial crops', 'C. End farmer participation', 'D. Combine seed storage with living conservation'])
          ]
        },
        {
          title: 'Passage 3: How Cities Remember',
          meta: 'Academic · Paragraphs A–F · Questions 27–40',
          paragraphs: [
            { label: 'A', text: `A city’s memory is often associated with monuments, archives and named streets. Yet urban memory is also carried by ordinary routines: the route a market trader takes before dawn, the sound of a factory shift change or the location where neighbours once gathered during a flood. These forms of knowledge are unevenly recorded. Official archives preserve plans and decisions, while personal accounts may disappear when residents move or buildings are demolished. Urban researchers have begun to ask not only what a city commemorates, but whose experiences become visible in the stories it tells about itself. A street name may survive several changes of population, yet residents can attach different meanings to it depending on when they arrived and what they witnessed. A transport map may show where a bridge stood, but it cannot reveal whether families saw the structure as a boundary or a meeting point.` },
            { label: 'B', text: `One method is to combine old maps with oral histories. Researchers can compare how a street was drawn with how people remember using it, and notice where the records disagree. A former rail yard may appear as empty land on a planning document even though workers recall a busy repair depot. Neither source automatically settles the question: maps reflect the categories of their makers, and memory can change over time. The comparison is useful precisely because it exposes different perspectives. It can guide further investigation into employment records, photographs or physical traces that were not considered initially. Interviewers can ask the same open questions of several people, then note where accounts agree and where an individual perspective remains distinct. Researchers can compare memories with dated photographs, while treating the absence of a picture as a gap rather than proof that an event did not occur.` },
            { label: 'C', text: `Digital mapping has made it easier to attach photographs, recordings and recollections to specific places. Community projects sometimes invite participants to add their own descriptions, creating a map that changes as new material arrives. This openness also creates practical difficulties. A person may describe an event involving others who did not consent to have their names published, or may share a sensitive location. Project teams therefore develop moderation rules, allow contributors to choose whether material is public and explain how submissions can be corrected or removed. Participation is not simply a matter of collecting more stories; it requires agreements about who controls them. Consent should cover future uses as well as initial publication, because a recording collected for a local exhibition might later be reused in classroom material. Some teams keep a restricted copy of sensitive material and publish only a description, allowing scholarship without exposing a contributor's private details.` },
            { label: 'D', text: `A digital map can give an impression of completeness because its interface displays neat layers and searchable points. In reality, its contents may favour people with internet access, confidence in writing or time to contribute. Researchers in one neighbourhood found that younger professionals submitted many more entries than shift workers, even though the latter had lived locally for longer. The team added short facilitated sessions at community centres and accepted recorded contributions, which broadened participation. These adjustments did not make the sample perfectly representative, but they made the limits easier to see and reduced dependence on a single online method. The difference in participation does not mean that digital contributors are unimportant; it means their entries cannot automatically stand for every resident. A project can invite residents to comment on a map in person, which may surface experiences that a web form does not readily capture.` },
            { label: 'E', text: `When urban redevelopment is planned, memory projects can inform decisions without functioning as a veto on change. A collection of accounts may identify a building’s social role or a route used by people with limited mobility. Planners can then consider design changes, interpretive displays or the preservation of particular features. However, the evidence is not always decisive: residents may disagree about what should be retained, and a place may matter to one group while imposing costs on another. Transparent discussion is more credible than presenting a map as if it supplied a single uncontested public view. In some projects, participants review a draft map before it is released, correcting locations and identifying descriptions that may expose a neighbour to unwanted attention. Review meetings also give contributors a chance to challenge a description before it becomes part of a public account of the neighbourhood.` },
            { label: 'F', text: `The value of mapping urban memory is therefore not that it produces a definitive history. It makes fragments easier to encounter and compare, and can reveal omissions that an official archive leaves unnoticed. A project is most responsible when it preserves the context of each account, makes clear who contributed and describes what was not collected. This approach treats memory as evidence that can prompt questions, rather than as a substitute for historical analysis. In that sense, a city remembers through many voices, but no map can speak for all of them. A careful archive can therefore record not only events, but also the circumstances in which stories were collected and the gaps that remain. In this way, the archive can remain open to revision instead of freezing a single official version of the past.` }
          ],
          questions: [
            readingQuestion(27, 'Yes/No/Not Given', 'Official records preserve every resident’s experience equally.', 'NO', 'Paragraph A', 'The passage contrasts official plans with personal accounts that may disappear.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(28, 'Yes/No/Not Given', 'The writer considers oral histories and maps to be sources that can be compared.', 'YES', 'Paragraph B', 'Researchers compare how streets were mapped with how people remember using them.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(29, 'Yes/No/Not Given', 'Community mapping projects should publish every contribution without review.', 'NO', 'Paragraph C', 'The text recommends moderation, consent choices and correction or removal procedures.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(30, 'Yes/No/Not Given', 'A memory map can provide one uncontested view of redevelopment priorities.', 'NO', 'Paragraph E', 'Residents may disagree, and a place can matter differently to different groups.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(31, 'Matching Headings', 'Choose the correct heading for Paragraph C.', 'ii', 'Paragraph C', 'It considers privacy and control in participatory digital archives.', ['i. The limits of an attractive digital interface', 'ii. Negotiating privacy and ownership', 'iii. Using memories in planning decisions', 'iv. Comparing a plan with lived experience']),
            readingQuestion(32, 'Matching Headings', 'Choose the correct heading for Paragraph D.', 'i', 'Paragraph D', 'It explains how interface access and participation can skew contributions.', ['i. The limits of an attractive digital interface', 'ii. Negotiating privacy and ownership', 'iii. Using memories in planning decisions', 'iv. Comparing a plan with lived experience']),
            readingQuestion(33, 'Matching Information', 'Which paragraph describes a map that omitted workers’ activity?', 'B', 'Paragraph B', 'It gives the example of a rail yard shown as empty despite workers’ memories.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(34, 'Matching Information', 'Which paragraph reports efforts to include people who did not contribute online?', 'D', 'Paragraph D', 'Researchers added facilitated sessions and accepted recorded contributions.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(35, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Personal accounts can disappear when residents move or buildings are ______.', 'demolished', 'Paragraph A', 'The passage says accounts may disappear when buildings are demolished.', undefined, 'text'),
            readingQuestion(36, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Contributors should be able to correct or ______ their submissions.', 'remove', 'Paragraph C', 'Project rules should explain how material can be corrected or removed.', undefined, 'text'),
            readingQuestion(37, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. A responsible project should preserve each account’s ______.', 'context', 'Paragraph F', 'The conclusion says a project should preserve the context of each account.', undefined, 'text'),
            readingQuestion(38, 'Multiple Choice', 'Why might a digital memory map appear more complete than it is?', 'B', 'Paragraph D', 'A polished interface can hide that some groups are underrepresented.', ['A. It includes too many archived plans', 'B. Its visible layers can hide participation gaps', 'C. It records only demolished buildings', 'D. It prevents accounts from being compared']),
            readingQuestion(39, 'Multiple Choice', 'What did the researchers learn from combining oral histories and maps?', 'A', 'Paragraph B', 'Disagreement between sources can expose new questions for further investigation.', ['A. Differences can guide additional research', 'B. Maps are always more accurate than memories', 'C. Oral histories make physical evidence unnecessary', 'D. Rail yards were never used']),
            readingQuestion(40, 'Multiple Choice', 'What is the writer’s overall view of urban memory maps?', 'C', 'Paragraph F', 'They help compare fragments and reveal omissions but do not replace historical analysis.', ['A. They create a complete history', 'B. They should determine all planning decisions', 'C. They make evidence visible without speaking for everyone', 'D. They are useful only to archives'])
          ]
        }
      ]
    });

    DATA_BANK.academic.reading.push({
      id: 'acad-reading-original-2026-3',
      title: 'Academic Reading Paper 3: Mountain Archives, Citizen Science & the Limits of Prediction',
      passages: [
        {
          title: 'Passage 1: The Mountain That Keeps a Climate Record',
          meta: 'Academic · Paragraphs A–F · Questions 1–13',
          paragraphs: [
            { label: 'A', text: `High mountain glaciers preserve layers of snow that accumulate year after year. Each layer traps dust, gases and chemical traces from the atmosphere at the time it fell. Researchers drill cylindrical cores through the ice and examine these layers to reconstruct past conditions. The record is valuable because instruments have measured weather systematically for only a relatively short period. Yet a core is not a flawless archive: wind can remove snow, meltwater can move chemicals between layers and the ice itself flows downhill. Scientists must therefore distinguish a climatic signal from changes caused by the glacier’s movement. Older layers can contain clues about distant volcanic eruptions, but scientists compare several chemical markers before assigning a deposit to a particular event. A comparison with tree rings or lake sediments can reveal whether the same broad signal appears in archives formed by different processes.` },
            { label: 'B', text: `Before drilling, teams choose a site where annual layers are likely to remain distinct. A sheltered plateau may receive steady snowfall, while a steep slope loses snow through avalanches or wind. Radar surveys help estimate ice thickness and identify cracks, but they cannot establish the chemical content of each layer. Researchers also consult local observations about seasonal snow cover and access routes. These practical considerations can determine whether heavy equipment reaches a safe location. The selected site is consequently a compromise between scientific value, logistical cost and the risk of disturbing a fragile environment. A site that offers excellent ice preservation may be difficult to reach, and the safest route can change between the planning visit and the drilling season. Teams also carry contingency supplies because a delayed departure can expose samples to warming, even when the drilling itself has gone well.` },
            { label: 'C', text: `Once extracted, a core is divided into sections and kept cold during transport. In the laboratory, technicians measure properties such as acidity, dust concentration and the ratios of different oxygen isotopes. These indicators respond to temperature and moisture, but none provides a simple thermometer reading. An unusually dusty layer might reflect a dry period, a nearby landslide or a distant storm. To interpret it, scientists compare several indicators and match patterns with independent records. Results are reported with age ranges because annual layers become harder to count deeper in the ice. Laboratory results are checked against reference materials so that differences between instruments are not mistaken for changes in the atmosphere. These reference checks do not remove uncertainty, but they help identify whether an unexpected reading is environmental or technical.` },
            { label: 'D', text: `A major difficulty is deciding whether a change in the core represents local weather or a wider atmospheric event. Researchers compare cores from separate glaciers and look for the same pattern at a similar time. If a signal appears in several regions, a broad cause becomes more plausible, although differences in altitude and snowfall still matter. The comparison can also reveal when a local archive has been disturbed. Such checks are slow, but they prevent a compelling interpretation from depending on one unusual sample. Even a well-dated layer represents conditions at one location, and a storm may leave a stronger trace on one slope than on another. A cluster of unusual readings across nearby cores can be more informative than one striking result from a single site.` },
            { label: 'E', text: `The fieldwork depends on collaboration with people who know the mountains. Guides identify unstable routes and changes in snow conditions that may not appear in satellite images. In some regions, Indigenous communities have long recorded glacier advance and retreat in place names, seasonal practices and oral histories. Researchers increasingly treat these accounts as complementary observations, while recognising that they are not interchangeable with chemical measurements. Agreements about access, credit and the future use of samples are established before collection. This makes the work more respectful and can improve the choice of where to study. Local accounts can also reveal whether a proposed route crosses grazing land or a place of cultural significance that a remote survey cannot identify. Such consultation can prevent avoidable conflict and ensure that the benefits of the research are discussed before the expedition begins.` },
            { label: 'F', text: `As glaciers shrink, some records are approaching an irreversible limit. A warmer surface can melt layers that once preserved a clear sequence, and a small ice body may disappear entirely. Researchers cannot preserve every glacier by drilling it, nor can a core reproduce the living landscape from which it came. The priority is to identify archives that contain distinctive information and collect them before their structure is lost. A core offers evidence about past atmosphere, but its interpretation remains strongest when combined with observation, local knowledge and other archives. Once an archive has melted, later researchers cannot repeat the same measurement, making careful storage and transparent documentation especially important. Museums and research centres therefore plan storage capacity before collection, rather than assuming that a future facility will always be available.` }
          ],
          questions: [
            readingQuestion(1, 'True/False/Not Given', 'The chemical traces in a glacier core are trapped in yearly snow layers.', 'TRUE', 'Paragraph A', 'The passage says each accumulating snow layer traps atmospheric material.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(2, 'True/False/Not Given', 'Every deep layer in a glacier can be dated by counting annual bands easily.', 'FALSE', 'Paragraph C', 'Annual layers become harder to count deeper in the ice.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(3, 'True/False/Not Given', 'Radar can identify the chemical composition of each ice layer.', 'FALSE', 'Paragraph B', 'Radar estimates thickness and cracks but cannot establish chemical content.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(4, 'True/False/Not Given', 'The researchers always transport cores by helicopter.', 'NOT GIVEN', 'Paragraph C', 'The passage says cores are kept cold during transport but names no transport method.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(5, 'Matching Information', 'Which paragraph describes how a dusty layer may have several possible causes?', 'C', 'Paragraph C', 'It gives several possible sources for unusual dust and recommends comparing indicators.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(6, 'Matching Information', 'Which paragraph discusses agreements about access and credit?', 'E', 'Paragraph E', 'It says access, credit and sample use are agreed before collection.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(7, 'Matching Information', 'Which paragraph explains why researchers compare distant glaciers?', 'D', 'Paragraph D', 'Comparisons help distinguish a wide atmospheric event from a local signal.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(8, 'Matching Headings', 'Choose the correct heading for Paragraph B.', 'ii', 'Paragraph B', 'The paragraph describes balancing site quality, access, cost and environmental risk.', ['i. Reading a signal from several indicators', 'ii. Selecting a site under practical constraints', 'iii. Why some archives may soon vanish', 'iv. Local guides as research partners']),
            readingQuestion(9, 'Matching Headings', 'Choose the correct heading for Paragraph F.', 'iii', 'Paragraph F', 'It explains how glacier loss threatens the preservation of records.', ['i. Reading a signal from several indicators', 'ii. Selecting a site under practical constraints', 'iii. Why some archives may soon vanish', 'iv. Local guides as research partners']),
            readingQuestion(10, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. Wind may remove accumulated ______.', 'snow', 'Paragraph A', 'The passage lists wind as a process that can remove snow.', undefined, 'text'),
            readingQuestion(11, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. Radar surveys can estimate ice ______.', 'thickness', 'Paragraph B', 'Radar helps estimate the thickness of the ice.', undefined, 'text'),
            readingQuestion(12, 'Multiple Choice', 'Why is a core not interpreted as a simple thermometer?', 'A', 'Paragraph C', 'Indicators respond to temperature and moisture but have other possible causes.', ['A. Several processes can affect each indicator', 'B. Ice contains no chemical traces', 'C. Deep layers are always warmer', 'D. Scientists do not measure isotopes']),
            readingQuestion(13, 'Multiple Choice', 'What does the writer recommend for interpreting a glacier core?', 'D', 'Paragraph F', 'The conclusion says interpretation is strongest alongside other archives and local knowledge.', ['A. Ignore local observation', 'B. Treat one core as conclusive', 'C. Avoid recording uncertainty', 'D. Combine it with other kinds of evidence'])
          ]
        },
        {
          title: 'Passage 2: Citizen Scientists and the Quality of Evidence',
          meta: 'Academic · Paragraphs A–F · Questions 14–26',
          paragraphs: [
            { label: 'A', text: `When volunteers record birds, rainfall or street trees, they can gather observations over an area too large for a small research team to cover. These projects, often called citizen science, range from occasional public surveys to carefully designed monitoring programmes. Their value is not simply the number of people involved. A useful observation must be defined clearly enough that different participants can record comparable information. A photograph of a bird may be helpful, but a note that says only “many birds” is difficult to analyse. Project designers therefore decide what volunteers should record and how much training is needed. A project about seasonal change might ask for the first flowering date, while a project about abundance needs a repeatable count and a defined search area. The form should distinguish an observation from an interpretation, so a participant can report what was seen without guessing at its cause.` },
            { label: 'B', text: `In a national garden survey, participants counted pollinating insects during a fixed ten-minute period. The instruction reduced variation in how long a count lasted, but volunteers still differed in how confidently they identified species. Organisers provided a picture guide and asked participants to photograph uncertain insects. Experts later checked a sample of images. This did not remove every error, yet it allowed the research team to estimate where identification was least reliable. The project found that standard instructions and a route for review were more effective than assuming every volunteer began with the same expertise. Organisers can compare a volunteer's results with expert assessments over time, offering targeted support where a recurring identification problem appears. Short practice exercises can show participants how to use the guide consistently before they contribute records to the main dataset.` },
            { label: 'C', text: `Some researchers worry that volunteer data will be biased towards accessible locations. People are more likely to record observations near homes, roads and popular parks than in remote wetlands. Statistical methods can account for uneven effort if the project records where participants looked and how long they spent there. Without those details, an apparent increase in sightings may mean that more people submitted records rather than that the species became more common. Data quantity and data quality are therefore related but not identical: a large collection can still answer the wrong question if its sampling process is unclear. Recording the route and duration of a search helps distinguish an area with few observations from one where few people actually looked. A map of submitted records should therefore be read with the survey effort in mind, not as a direct picture of where a species lives.` },
            { label: 'D', text: `Technology has lowered the effort needed to submit a record. A mobile application can attach a location and time automatically, and a built-in checklist can prevent incomplete forms. However, a phone’s coordinates may be inaccurate near tall buildings, and not every participant owns a compatible device. Projects that rely on an application alone risk excluding people and locations. Some organisers retain paper forms or telephone reporting, then enter the information centrally. Offering alternatives costs more, but it can make the sample less dependent on access to particular technology. Offline forms can be especially useful in rural areas, although staff must later check that dates and locations were transferred accurately. For some participants, a paper form is more convenient than an application, particularly when observations are made during outdoor work.` },
            { label: 'E', text: `Volunteers can contribute more than observations. Experienced participants may help refine survey questions, explain local seasonal patterns or identify a site that researchers have overlooked. This involvement can strengthen trust and make the work relevant to the community. It also requires researchers to be transparent about what decisions are open to discussion. A project may invite volunteers to recommend locations while keeping the final identification process with trained specialists. Clear roles prevent participation from being described as equal authority over every scientific conclusion. Participants who help interpret local patterns may notice that a survey period conflicts with a festival or a seasonal activity that affects access. These contributions can shape a useful research question while leaving the evidential standards and responsibilities clear to everyone involved.` },
            { label: 'F', text: `The strongest citizen-science projects treat quality assurance as part of their design rather than a final repair. They specify the question, record sampling effort, provide practical guidance and explain how uncertain reports will be reviewed. Researchers should publish limitations alongside findings, including which groups or environments were poorly represented. These safeguards do not make volunteer data perfect, just as professional observations are not free from error. They make the evidence more interpretable and help the public understand what conclusions the observations can reasonably support. Publishing the protocol and its revisions allows later teams to understand why the observations were collected in a particular way. A transparent protocol also helps readers judge whether the findings can be compared fairly with a later survey.` }
          ],
          questions: [
            readingQuestion(14, 'Yes/No/Not Given', 'The writer believes that a large number of volunteers alone guarantees useful data.', 'NO', 'Paragraph A', 'The passage says value depends on clear comparable observations, not simply participant numbers.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(15, 'Yes/No/Not Given', 'The garden survey asked participants to count insects for a set period.', 'YES', 'Paragraph B', 'The survey used a fixed ten-minute counting period.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(16, 'Yes/No/Not Given', 'The insect project removed every identification error.', 'NO', 'Paragraph B', 'The text says image checks did not remove every error.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(17, 'Yes/No/Not Given', 'The mobile application used in the garden survey was created by a university.', 'NOT GIVEN', 'Paragraph D', 'The paragraph discusses mobile applications generally and identifies no university developer.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(18, 'Matching Information', 'Which paragraph distinguishes an increase in reports from an increase in a species?', 'C', 'Paragraph C', 'It says greater sightings may result from more submissions rather than more animals.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(19, 'Matching Information', 'Which paragraph describes using photographs to review uncertain identifications?', 'B', 'Paragraph B', 'Volunteers photograph uncertain insects and experts later check a sample.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(20, 'Matching Information', 'Which paragraph discusses roles that volunteers and specialists may have?', 'E', 'Paragraph E', 'It distinguishes volunteer input from specialist responsibility for final identification.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(21, 'Multiple Choice', 'Why should a project record where and how long people searched?', 'B', 'Paragraph C', 'Knowing sampling effort helps researchers account for uneven observation.', ['A. To prevent participants from using cameras', 'B. To account for uneven effort in the analysis', 'C. To replace training materials', 'D. To guarantee every site is remote']),
            readingQuestion(22, 'Multiple Choice', 'What is a risk of relying only on a mobile application?', 'D', 'Paragraph D', 'Some people lack compatible devices and phone locations may be inaccurate.', ['A. It makes every form incomplete', 'B. It prevents time recording', 'C. It removes all sampling bias', 'D. It can exclude people and places']),
            readingQuestion(23, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. The garden survey used a picture ______ to support identification.', 'guide', 'Paragraph B', 'Organisers provided a picture guide for species identification.', undefined, 'text'),
            readingQuestion(24, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. Phones may provide inaccurate ______ near tall buildings.', 'coordinates', 'Paragraph D', 'The passage says phone coordinates may be inaccurate near tall buildings.', undefined, 'text'),
            readingQuestion(25, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the passage. Reports with uncertain identifications can be checked by ______.', 'experts', 'Paragraph B', 'Experts later checked a sample of submitted images.', undefined, 'text'),
            readingQuestion(26, 'Multiple Choice', 'What do the strongest projects do with limitations?', 'C', 'Paragraph F', 'They publish limitations and explain what conclusions the evidence can support.', ['A. Hide them from participants', 'B. Treat volunteer records as perfect', 'C. Explain them alongside findings', 'D. Replace all volunteer observations'])
          ]
        },
        {
          title: 'Passage 3: Prediction, Explanation and the Unseen',
          meta: 'Academic · Paragraphs A–F · Questions 27–40',
          paragraphs: [
            { label: 'A', text: `Predictions are often treated as the most decisive test of a scientific theory. If a calculation anticipates an eclipse or a chemical reaction, the success appears to show that the theory describes reality accurately. Yet a prediction may succeed for more than one reason. A model can capture a stable pattern without identifying every mechanism that produces it, and two competing explanations may make the same forecast under the conditions tested. The challenge is not to dismiss successful predictions, but to ask what, exactly, their success establishes. The distinction matters in fields where observations are rare, because a forecast may be tested only once before a decision has to be made. A weather service may predict a range of rainfall rather than one exact total, because the range better reflects what its evidence can support. Scientists may test both explanations again under conditions where their forecasts diverge.` },
            { label: 'B', text: `A useful prediction is normally specified before the observation it is meant to anticipate. This reduces the temptation to adjust a model after seeing the result. In practice, scientists may still revise instruments, definitions or assumptions, so the history of a prediction matters. A forecast that matches one chosen measurement is weaker evidence than one that survives a range of independent tests. Repetition can expose a coincidence, although repeated agreement does not by itself reveal why a pattern occurs. Prediction and explanation are connected, but they answer different questions. Keeping a record of revisions helps readers see whether a prediction was genuinely prospective or became convincing only after its assumptions were altered. This is why a forecast should be accompanied by a clear description of the observation, the date and the assumptions that produced it. A prediction also needs a measure that can be observed consistently.` },
            { label: 'C', text: `Consider a simple model that predicts how quickly a cup of tea cools. It may assume a fixed room temperature and ignore air movement, the cup’s material and evaporation. Under stable laboratory conditions, its estimate could be useful. Near an open window, the same model might fail because a condition it ignored has changed. That failure does not prove that the calculation was worthless; it shows that its domain of application was narrower than a user assumed. Researchers can improve the model by adding variables, but each addition creates new measurements and uncertainties. A scientist who uses the cooling model outside the laboratory should state which conditions are measured and which are simply assumed to remain stable. The example shows that a model can be fit for one task and unsuitable for another, even when its equations have not changed. Its usefulness depends on matching the model conditions to the real setting.` },
            { label: 'D', text: `Complex models present a different problem. A forecast assembled from many interacting variables can fit past observations closely, yet still perform poorly on new data. This can happen when a model has learned incidental details of its training examples rather than a pattern that persists. Researchers therefore reserve some observations for tests the model did not use during construction. A strong result on this separate set is encouraging, but the choice of test data and the similarity of future conditions still matter. No single score guarantees that a prediction will remain reliable everywhere. In practical modelling, a simpler account may be preferred if its assumptions are visible and its errors are small enough for the decision at hand. A model that adds detail can become harder to validate, especially when reliable measurements for the new variables are scarce. This matters when data from one region are reused elsewhere.` },
            { label: 'E', text: `Public decisions rarely wait until uncertainty disappears. A flood forecast may help a town decide whether to close a road, even if the exact water level is unknown. Decision-makers compare the cost of a false alarm with the harm of failing to act, and different communities may reasonably choose different thresholds. Scientists can clarify the range of likely outcomes and the assumptions behind them, but they do not determine the values that guide every decision. Describing uncertainty is therefore part of useful advice, not a way of avoiding responsibility. For a town, the balance may change as population, building design or warning systems change, so thresholds should be reviewed rather than treated as permanent. Emergency planners may accept more false alarms when the consequence of missing a flood is severe, while residents may weigh disruption differently. Communities can revise plans as new information and experience accumulate.` },
            { label: 'F', text: `The distinction between prediction and explanation encourages a more careful view of scientific success. A reliable forecast can be practically valuable before its underlying cause is fully understood. Conversely, an explanatory theory may illuminate a process without predicting every individual event. Confidence grows when independent methods converge, when assumptions are visible and when a result survives attempts to challenge it. Science does not require every model to answer every question; it requires claims to be matched to the evidence and conditions that support them. Independent agreement is particularly persuasive when methods have different weaknesses, since the same hidden assumption is then less likely to explain every result. A model is most useful when scientists explain its intended use and decision-makers understand where its reliability has not been established. A model limit should remain visible whenever results guide action.` }
          ],
          questions: [
            readingQuestion(27, 'Yes/No/Not Given', 'The writer says that a successful prediction always identifies every mechanism involved.', 'NO', 'Paragraph A', 'A model can predict a stable pattern without identifying every mechanism.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(28, 'Yes/No/Not Given', 'A prediction specified before observation can reduce post-result adjustment.', 'YES', 'Paragraph B', 'The passage says advance specification reduces the temptation to adjust a model afterwards.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(29, 'Yes/No/Not Given', 'Adding variables to a model can introduce additional uncertainties.', 'YES', 'Paragraph C', 'More variables require extra measurements and create new uncertainties.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(30, 'Yes/No/Not Given', 'Every town uses the same acceptable threshold for flood warnings.', 'NO', 'Paragraph E', 'Different communities may reasonably choose different thresholds.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(31, 'Matching Headings', 'Choose the correct heading for Paragraph C.', 'ii', 'Paragraph C', 'The tea example shows that a useful model can fail outside its conditions.', ['i. Testing a model on unfamiliar data', 'ii. A useful model with a narrow domain', 'iii. Deciding when a forecast is actionable', 'iv. The difference between forecast and cause']),
            readingQuestion(32, 'Matching Headings', 'Choose the correct heading for Paragraph D.', 'i', 'Paragraph D', 'It explains why models are tested on observations not used during construction.', ['i. Testing a model on unfamiliar data', 'ii. A useful model with a narrow domain', 'iii. Deciding when a forecast is actionable', 'iv. The difference between forecast and cause']),
            readingQuestion(33, 'Matching Information', 'Which paragraph states that decision-makers weigh a false alarm against inaction?', 'E', 'Paragraph E', 'It describes comparing the cost of a false alarm with the harm of failing to act.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(34, 'Matching Information', 'Which paragraph says two explanations may make the same forecast?', 'A', 'Paragraph A', 'It notes competing explanations can agree under the conditions tested.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(35, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Researchers may keep observations separate for ______ tests.', 'independent', 'Paragraph D', 'The paragraph discusses holding observations back for separate testing.', undefined, 'text'),
            readingQuestion(36, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. A tea-cooling model may ignore air movement and ______.', 'evaporation', 'Paragraph C', 'The example lists evaporation among conditions the simple model ignores.', undefined, 'text'),
            readingQuestion(37, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Confidence increases when independent methods ______.', 'converge', 'Paragraph F', 'The conclusion names convergence between independent methods as support for confidence.', undefined, 'text'),
            readingQuestion(38, 'Multiple Choice', 'Why can a complex model fail on new observations?', 'B', 'Paragraph D', 'It may have learned incidental details rather than a lasting pattern.', ['A. It has no variables', 'B. It fits incidental details in its examples', 'C. It was never compared with old data', 'D. It predicts only eclipses']),
            readingQuestion(39, 'Multiple Choice', 'What is the writer’s position on uncertainty in public advice?', 'C', 'Paragraph E', 'The writer says describing uncertainty helps decisions and does not avoid responsibility.', ['A. It should be hidden until certainty is reached', 'B. It makes forecasts useless', 'C. It helps people understand ranges and assumptions', 'D. It replaces decisions about values']),
            readingQuestion(40, 'Multiple Choice', 'Which statement best captures the passage’s conclusion?', 'A', 'Paragraph F', 'Claims should match the evidence and conditions supporting them.', ['A. Scientific claims should be limited to what evidence supports', 'B. Every theory must predict every event', 'C. Only explanations have practical value', 'D. A single score guarantees reliability'])
          ]
        }
      ]
    });

    DATA_BANK.general.reading.push({
      id: 'gen-reading-original-2026-2',
      title: 'General Training Reading Paper 2: Neighbourhood Services, Staff Guidance & Public Gardens',
      passages: [
        {
          title: 'Section 1: Local Services and Everyday Notices',
          meta: 'General Training · Five service texts · Questions 1–14',
          paragraphs: [
            { label: 'A', text: `WEST QUAY LIBRARY — DIGITAL SUPPORT. Free 25-minute appointments are available on Wednesdays for help with online forms, email and library e-books. Bring your own phone, tablet or laptop and any passwords you will need; staff cannot reset accounts belonging to other organisations. Book at the help desk or by telephone. The last appointment begins at 4:35 p.m. Children under 14 must attend with an adult.` },
            { label: 'B', text: `HILLCREST MEDICAL CENTRE — BLOOD TESTS. The walk-in service is open Monday to Friday, 7:30–10:00 a.m. Please take your request form to reception before joining the queue. Patients who need fasting tests should not eat for eight hours beforehand; water is permitted. Results are sent to the referring clinician, not issued at the desk. The centre has moved its entrance to the car-park side during building work.` },
            { label: 'C', text: `CITY CYCLE SCHEME — MONTHLY MEMBERSHIP. A standard pass costs £12 and includes unlimited journeys of up to 30 minutes. Longer rides incur a charge of £1 for each additional 15 minutes. Bikes must be returned to an official dock; leaving one outside a dock may result in a £20 fee. A reduced annual pass is available to college students with a current identification card. Helmets are not supplied.` },
            { label: 'D', text: `RIVERSIDE THEATRE — ACCESSIBLE PERFORMANCE. Saturday’s 2 p.m. performance includes live captions displayed above the stage. Seats with a clear view of the caption screen can be reserved by phone until noon on Thursday. Step-free entry is through the east doors, which open 30 minutes before the performance. Guide dogs are welcome, and a quiet room is available beside the main foyer. The building’s lift is being serviced; contact the box office about wheelchair seating.` },
            { label: 'E', text: `GREENFIELD COMMUNITY GARDEN — OPEN DAY. Visitors are welcome on the first Sunday of each month from 10 a.m. to 1 p.m. Tools are provided during supervised sessions, but participants should wear closed shoes and bring water. Children may help plant seedlings when accompanied by an adult. The garden is closed during heavy rain because the paths become slippery. To request a plot, attend an open day and complete a paper application; there is no online form.` }
          ],
          questions: [
            readingQuestion(1, 'True/False/Not Given', 'The library provides a free appointment lasting 25 minutes.', 'TRUE', 'Text A', 'The notice says the Wednesday appointments are free and last 25 minutes.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(2, 'True/False/Not Given', 'Library staff can reset passwords for any online account.', 'FALSE', 'Text A', 'Staff cannot reset accounts belonging to other organisations.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(3, 'True/False/Not Given', 'Blood-test results can be collected from reception.', 'FALSE', 'Text B', 'The results go to the referring clinician and are not issued at the desk.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(4, 'True/False/Not Given', 'A cycle member pays a charge for a journey that lasts 45 minutes.', 'TRUE', 'Text C', 'Rides beyond 30 minutes incur a charge for each additional 15 minutes.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(5, 'True/False/Not Given', 'The theatre lift will be repaired before Saturday.', 'NOT GIVEN', 'Text D', 'The notice says the lift is being serviced but gives no completion date.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(6, 'Matching Information', 'Which text explains where a temporary entrance can be found?', 'B', 'Text B', 'The medical centre entrance has moved to the car-park side.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(7, 'Matching Information', 'Which text gives instructions about returning hired equipment?', 'C', 'Text C', 'Cycle-scheme bikes must be returned to an official dock.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(8, 'Matching Information', 'Which text describes an event where children may take part in planting?', 'E', 'Text E', 'Children may plant seedlings when accompanied by an adult.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(9, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. The library’s final appointment starts at ______.', '4:35 p.m.', 'Text A', 'The last appointment begins at 4:35 p.m.', undefined, 'text'),
            readingQuestion(10, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. Before a fasting test, patients should avoid food for ______ hours.', 'eight', 'Text B', 'The clinic requires patients to avoid food for eight hours.', undefined, 'text'),
            readingQuestion(11, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. The cycle scheme’s standard monthly pass costs £______.', '12', 'Text C', 'The monthly standard pass costs £12.', undefined, 'text'),
            readingQuestion(12, 'Multiple Choice', 'Until when can caption-view seats be reserved by telephone?', 'C', 'Text D', 'The reservation deadline is noon on Thursday.', ['A. Friday evening', 'B. Saturday morning', 'C. Noon on Thursday', 'D. One week after the show']),
            readingQuestion(13, 'Multiple Choice', 'What should a garden visitor wear?', 'A', 'Text E', 'The garden asks participants to wear closed shoes.', ['A. Closed shoes', 'B. A supplied helmet', 'C. Formal clothing', 'D. Waterproof gloves only']),
            readingQuestion(14, 'Multiple Choice', 'How can someone request a garden plot?', 'D', 'Text E', 'Applicants attend an open day and complete a paper application.', ['A. Submit an online form', 'B. Telephone the library', 'C. Ask the theatre box office', 'D. Attend an open day and complete a paper form'])
          ]
        },
        {
          title: 'Section 2: Workplace Procedures and Benefits',
          meta: 'General Training · Three workplace texts · Questions 15–27',
          paragraphs: [
            { label: 'A', text: `NORTHSTAR FOODS — SHIFT AND BREAK POLICY. The production floor operates from 6 a.m. to 10 p.m. Employees must record the start and end of each shift using the clock beside the staff entrance. A 30-minute unpaid meal break is scheduled for shifts longer than six hours; the supervisor assigns a break time so that each line remains covered. Staff may exchange a shift with a trained colleague after both employees and the duty manager approve the change. Overtime must be agreed in writing before it is worked.` },
            { label: 'B', text: `WORKPLACE SAFETY — CHEMICAL STORAGE. Cleaning products must remain in their labelled containers and be returned to the locked cabinet after use. Never mix products, even if a surface appears difficult to clean. If a bottle leaks, keep people away and contact the safety officer; do not wipe it up without the correct protective equipment. The officer’s number is posted beside the cabinet. New staff complete a 20-minute briefing before they handle chemicals, and refresher training is provided every spring.` },
            { label: 'C', text: `LEARNING AND FAMILY LEAVE. Permanent staff may request up to three paid days per year to attend job-related training. Applications should reach the department manager at least ten working days before a course begins. The company will reimburse course fees up to £450 after the employee submits a receipt and proof of attendance. Parents may request flexible hours for up to eight weeks after a child joins the household; arrangements are reviewed with Human Resources and are not automatic. Unused training days cannot be carried into the next year.` }
          ],
          questions: [
            readingQuestion(15, 'True/False/Not Given', 'Employees record their hours at the staff entrance.', 'TRUE', 'Text A', 'The clock for recording shifts is beside the staff entrance.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(16, 'True/False/Not Given', 'Every employee chooses their own meal-break time.', 'FALSE', 'Text A', 'The supervisor assigns break times to maintain line coverage.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(17, 'True/False/Not Given', 'Staff may mix cleaning products if they wear gloves.', 'FALSE', 'Text B', 'The policy says never to mix products.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(18, 'True/False/Not Given', 'Chemical refresher training is provided twice a year.', 'FALSE', 'Text B', 'Refresher training is provided every spring.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(19, 'Matching Information', 'Which text explains how two colleagues can exchange a shift?', 'A', 'Text A', 'Both employees and the duty manager must approve the swap.', ['A', 'B', 'C']),
            readingQuestion(20, 'Matching Information', 'Which text explains what to do if a container leaks?', 'B', 'Text B', 'Staff keep people away and contact the safety officer.', ['A', 'B', 'C']),
            readingQuestion(21, 'Matching Information', 'Which text sets a deadline for training-course applications?', 'C', 'Text C', 'Applications must arrive ten working days before the course.', ['A', 'B', 'C']),
            readingQuestion(22, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. The meal break for a long shift lasts ______ minutes.', '30', 'Text A', 'Shifts longer than six hours include a 30-minute meal break.', undefined, 'text'),
            readingQuestion(23, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. The safety officer’s contact number is posted beside the ______.', 'cabinet', 'Text B', 'The phone number is posted beside the chemical cabinet.', undefined, 'text'),
            readingQuestion(24, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. The maximum training-fee reimbursement is £______.', '450', 'Text C', 'Course fees are reimbursed up to £450.', undefined, 'text'),
            readingQuestion(25, 'Multiple Choice', 'When must overtime be approved?', 'B', 'Text A', 'The policy requires written agreement before overtime is worked.', ['A. After payroll closes', 'B. In writing before it is worked', 'C. By any colleague', 'D. Only during spring']),
            readingQuestion(26, 'Multiple Choice', 'What should an employee do first after finding a leaking cleaning bottle?', 'D', 'Text B', 'Staff should keep others away and contact the safety officer.', ['A. Put it in a different container', 'B. Wash it down the drain', 'C. Ask a new employee to clean it', 'D. Keep people away and contact the safety officer']),
            readingQuestion(27, 'Multiple Choice', 'What happens to unused training days?', 'A', 'Text C', 'Unused days cannot be carried into the next year.', ['A. They cannot be carried forward', 'B. They are paid in cash', 'C. They become family leave', 'D. They are added to overtime'])
          ]
        },
        {
          title: 'Section 3: Why Small Urban Parks Matter',
          meta: 'General Training · General-interest article · Paragraphs A–F · Questions 28–40',
          paragraphs: [
            { label: 'A', text: `A pocket park may occupy no more space than a vacant building plot or a wide corner between streets. Its small size can make it easy to overlook in city plans, where large regional parks attract more attention. Yet for residents who cannot easily travel across town, a nearby patch of shade and open ground may be more useful than a much larger green space several kilometres away. Urban planners have started examining these small sites as part of a network rather than judging each one in isolation. Their value depends not only on area, but also on where they sit in relation to homes, shops and daily routes. Their value is not measured only by acreage: a narrow planted corridor can connect larger green spaces and give residents a shaded route through a dense district. In older neighbourhoods, a small park may also preserve mature trees that would take decades to replace if they were removed for redevelopment.` },
            { label: 'B', text: `The first challenge is choosing a site. Some cities convert unused land, while others redesign a corner already used for parking or deliveries. A location that looks empty on a map may serve as a shortcut or provide access to a building. Planners therefore walk the area at different times and speak with people who live or work nearby. In one district, a proposed garden was moved several streets after residents explained that an older population used a shaded route to reach a clinic. This kind of consultation takes time, but it can prevent a new park from interrupting important everyday movement. On hot days, trees cool nearby surfaces through shade and the release of water from leaves, although the benefit varies with species and local design. The cooling effect can extend beyond the park boundary, but nearby buildings and wind patterns influence how far it reaches.` },
            { label: 'C', text: `Small parks can offer benefits that are difficult to measure with a single indicator. Trees shade pavement and cool the immediate surroundings, while plants can absorb some rainwater. A bench provides a place to rest, and a modest play area may make a street more welcoming to families. The effect varies with design and maintenance: a bare paved square offers less shade, while dense planting may reduce visibility if paths are poorly arranged. Researchers often measure temperature, use and planting separately, then combine the results with interviews. A park’s success is partly environmental and partly social. Researchers therefore combine temperature readings with interviews, noting whether people feel comfortable enough to stay and whether paths are easy to reach. A count of visitors alone cannot show whether people feel welcome, so observation and interviews help explain how the space is used.` },
            { label: 'D', text: `Maintenance is a recurring concern. A small site can still require watering, litter removal and repairs, and the responsibility may be divided between city departments and local groups. Volunteers can organise planting days, but they should not be expected to replace basic public services. Some projects arrange a written agreement that names who inspects equipment and who pays for water. Where no one is clearly responsible, a promising space may deteriorate after its opening event. The most attractive design is therefore not always the most durable; planners need to consider the time and resources available for its care. Even a modest garden may support pollinators when its flowers are available across several seasons rather than appearing in one short burst. Garden managers can choose native plants suited to local conditions, reducing the need for frequent watering and replacement.` },
            { label: 'E', text: `The distribution of green space also raises questions of fairness. Wealthier districts may have more organisations able to campaign for improvements, while areas with the greatest heat exposure have fewer public facilities. Mapping can help identify gaps, but a list of low-park neighbourhoods does not explain residents’ priorities. Some may prefer a shaded walking route, others a play space or a quiet place to sit. City teams have begun to combine temperature maps with local meetings before deciding how funds are spent. This does not guarantee agreement, but it makes the decision process more visible. Clear maintenance agreements help prevent a shared space from becoming unusable when responsibility is divided between residents, a landlord and a council. Regular inspections can identify broken equipment or poor drainage before a minor problem makes the space unsafe.` },
            { label: 'F', text: `A pocket park cannot solve every problem linked to heat, housing or inequality. It can, however, provide a small and accessible improvement when connected to safe paths, public transport and other green areas. The strongest projects treat residents as partners from site selection through maintenance, while keeping responsibility for public standards with the city. Evaluating a park several years after opening can reveal whether it is still used and what needs to change. In this way, the small park is less a finished object than one part of a continuing conversation about how shared urban space should work. When plans are discussed early, residents can identify practical needs such as seating, lighting or a clear route for people using mobility aids. A garden shaped with residents is more likely to reflect the routines of people who use it throughout the week.` }
          ],
          questions: [
            readingQuestion(28, 'Yes/No/Not Given', 'The writer argues that a nearby small park can be more useful to some residents than a distant large park.', 'YES', 'Paragraph A', 'The paragraph contrasts accessible nearby space with a larger park several kilometres away.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(29, 'Yes/No/Not Given', 'Planners can identify every site’s daily use by studying a map alone.', 'NO', 'Paragraph B', 'A mapped site may have unrecorded shortcuts or access uses, so planners walk and consult residents.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(30, 'Yes/No/Not Given', 'The writer thinks volunteers should replace city maintenance services.', 'NO', 'Paragraph D', 'The text says volunteers should not replace basic public services.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(31, 'Yes/No/Not Given', 'Every pocket park includes a play area.', 'NOT GIVEN', 'Paragraph C', 'Play areas are given as a possible feature, not a feature of every park.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(32, 'Matching Information', 'Which paragraph describes moving a proposed site after residents identified a clinic route?', 'B', 'Paragraph B', 'Residents’ explanation led planners to move the garden several streets.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(33, 'Matching Information', 'Which paragraph discusses a written agreement about care responsibilities?', 'D', 'Paragraph D', 'It describes agreements that identify inspection and water costs.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(34, 'Matching Information', 'Which paragraph describes combining heat maps with local meetings?', 'E', 'Paragraph E', 'City teams combine temperature maps and meetings before spending decisions.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(35, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Pocket parks are assessed as part of a ______.', 'network', 'Paragraph A', 'Planners examine the sites as a network rather than separately.', undefined, 'text'),
            readingQuestion(36, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Some plants can absorb ______ water.', 'rain', 'Paragraph C', 'The passage says plants can absorb some rainwater.', undefined, 'text'),
            readingQuestion(37, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. A park should be evaluated several years after it ______.', 'opens', 'Paragraph F', 'Follow-up evaluation several years after opening can reveal use and needed changes.', undefined, 'text'),
            readingQuestion(38, 'Multiple Choice', 'Why did planners move the garden site in the example?', 'C', 'Paragraph B', 'Residents explained that an older population depended on a shaded clinic route.', ['A. The original site was too close to shops', 'B. The new site had more parking', 'C. Residents relied on a shaded route to a clinic', 'D. The park required a larger play area']),
            readingQuestion(39, 'Multiple Choice', 'What does the writer say about measuring park success?', 'A', 'Paragraph C', 'Researchers measure several physical and social aspects rather than one indicator.', ['A. It requires considering environmental and social effects', 'B. Temperature alone is sufficient', 'C. Only the opening event matters', 'D. Planting should not be measured']),
            readingQuestion(40, 'Multiple Choice', 'How does the writer view a pocket park?', 'D', 'Paragraph F', 'The conclusion frames it as part of ongoing shared-space planning.', ['A. A complete answer to city inequality', 'B. A private amenity', 'C. A substitute for public transport', 'D. One part of continuing urban planning'])
          ]
        }
      ]
    });

    DATA_BANK.general.reading.push({
      id: 'gen-reading-original-2026-3',
      title: 'General Training Reading Paper 3: Travel and Work Notices, Staff Handbook & Community Archives',
      passages: [
        {
          title: 'Section 1: Travel, Courses and Community Notices',
          meta: 'General Training · Five everyday texts · Questions 1–14',
          paragraphs: [
            { label: 'A', text: `NORTHGATE TRAIN STATION — LUGGAGE ROOM. Open daily from 6 a.m. to 9 p.m. Bags may be stored for up to 12 hours. The charge is £6 per item, payable by card at the counter. Large bicycles and musical instruments are accepted only if space is available. Keep your receipt; it is required to collect your belongings. The room is closed on 4 October for a safety inspection, although the station itself remains open.` },
            { label: 'B', text: `RIVERSIDE ADULT COLLEGE — EVENING COOKERY. The six-week course starts Monday 14 January and runs from 7 to 9 p.m. Participants prepare a shared meal each week. Ingredients are included in the £72 fee, but students must bring an apron and closed-toe shoes. Vegetarian options are available if requested when registering. The first class meets in Kitchen 2, not the main teaching block. The college cannot refund fees after the second class.` },
            { label: 'C', text: `PARKSIDE HEALTH CLUB — POOL NOTICE. The main pool closes for cleaning from 1 to 5 p.m. on the first Tuesday of each month. The learner pool remains open, but swimming lessons are cancelled during that period. Members may use the gym without booking; squash courts must be reserved online at least one day in advance. Towels are available to hire for £2. Children under 12 must remain within arm’s reach of an adult in the water.` },
            { label: 'D', text: `COMMUNITY BUS 4 — WINTER ROUTE. From 2 December, the last weekday bus leaves Central Square at 8:40 p.m., 20 minutes earlier than the summer timetable. The Saturday service is unchanged. The bus stops outside Hillview Clinic on request after 6 p.m.; tell the driver before the previous stop. A folding wheelchair can be carried, but passengers who need the lift must book at least two hours ahead by calling the depot.` },
            { label: 'E', text: `EASTFIELD TOOL LIBRARY — MEMBERSHIP. Local residents can borrow hand tools for up to seven days. A £10 annual membership is required, and a refundable £15 deposit is taken for power tools. Items must be returned clean and complete; late returns incur £1 per day. The tool library opens Wednesday and Saturday, 9 a.m. to noon. A volunteer repair session takes place on the last Saturday of each month, but booking is essential.` }
          ],
          questions: [
            readingQuestion(1, 'True/False/Not Given', 'The station luggage room is open for 24 hours each day.', 'FALSE', 'Text A', 'It is open daily from 6 a.m. to 9 p.m.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(2, 'True/False/Not Given', 'A receipt is needed to retrieve stored luggage.', 'TRUE', 'Text A', 'The notice says the receipt is required to collect belongings.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(3, 'True/False/Not Given', 'The cookery course fee includes ingredients.', 'TRUE', 'Text B', 'Ingredients are included in the £72 fee.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(4, 'True/False/Not Given', 'The main pool is cleaned every Tuesday.', 'FALSE', 'Text C', 'It closes on the first Tuesday of each month, not every Tuesday.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(5, 'True/False/Not Given', 'The Saturday Community Bus 4 timetable changes in winter.', 'FALSE', 'Text D', 'The notice says the Saturday service is unchanged.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(6, 'Matching Information', 'Which text explains how to request a stop after a certain hour?', 'D', 'Text D', 'After 6 p.m., passengers tell the driver before the previous stop.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(7, 'Matching Information', 'Which text gives a daily charge for returning an item late?', 'E', 'Text E', 'Late tool returns incur £1 per day.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(8, 'Matching Information', 'Which text describes a closure that does not affect the whole building?', 'A', 'Text A', 'The luggage room closes for inspection while the station remains open.', ['A', 'B', 'C', 'D', 'E']),
            readingQuestion(9, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. A bag can be stored for up to ______ hours.', '12', 'Text A', 'The maximum storage period is 12 hours.', undefined, 'text'),
            readingQuestion(10, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. Students should wear closed-toe shoes and bring an ______.', 'apron', 'Text B', 'Cookery students must bring an apron and closed-toe shoes.', undefined, 'text'),
            readingQuestion(11, 'Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the texts. Power-tool borrowers pay a refundable deposit of £______.', '15', 'Text E', 'The refundable power-tool deposit is £15.', undefined, 'text'),
            readingQuestion(12, 'Multiple Choice', 'When does the learner pool remain open while the main pool is closed?', 'B', 'Text C', 'The learner pool remains open during the monthly cleaning closure.', ['A. During every lesson', 'B. During monthly main-pool cleaning', 'C. Only on Saturdays', 'D. After 9 p.m.']),
            readingQuestion(13, 'Multiple Choice', 'What is needed to use the tool-library repair session?', 'D', 'Text E', 'Booking is essential for the last-Saturday repair session.', ['A. A train receipt', 'B. A cooking apron', 'C. A gym membership', 'D. A booking']),
            readingQuestion(14, 'Multiple Choice', 'How far in advance must the wheelchair lift be booked?', 'A', 'Text D', 'Passengers book at least two hours ahead.', ['A. Two hours', 'B. One day', 'C. One week', 'D. No booking is required'])
          ]
        },
        {
          title: 'Section 2: Staff Handbook — Scheduling, Safety and Development',
          meta: 'General Training · Three workplace texts · Questions 15–27',
          paragraphs: [
            { label: 'A', text: `BRIGHTON PRINTWORKS — ATTENDANCE. Staff should arrive ready to begin at their rostered start time and record attendance using the touch screen in the break room. If delayed by more than ten minutes, telephone the shift coordinator before the shift begins. Swap requests must be submitted at least 48 hours beforehand and cannot be confirmed until a trained replacement has agreed. Staff may not work more than six consecutive days without a rest day. The weekly roster is posted every Thursday for the following week.` },
            { label: 'B', text: `LIFTING AND MANUAL HANDLING. Use the trolley provided for loads above 15 kilograms or whenever a package blocks your view. Keep the route clear and ask a colleague to guide you through a doorway. Do not lift from a twisted position; place your feet securely and bend your knees. Report any strain to the first-aid representative before leaving work, even if the pain seems minor. New employees complete a practical demonstration during induction, and annual refresher instruction is held in March.` },
            { label: 'C', text: `STAFF DEVELOPMENT AND FAMILY SUPPORT. Employees may apply for one paid development day each year. The course must relate to the current role or an agreed career plan, and a manager must approve it before booking. Receipts for travel or materials should be submitted within 20 days. Staff returning from parental leave may request a gradual return over up to four weeks; a meeting with the team lead should take place before the return date. Requests are considered individually and depend on safe operational cover.` }
          ],
          questions: [
            readingQuestion(15, 'True/False/Not Given', 'The weekly roster is posted on Thursday.', 'TRUE', 'Text A', 'The roster is posted every Thursday for the following week.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(16, 'True/False/Not Given', 'An employee can confirm a shift swap without another trained worker.', 'FALSE', 'Text A', 'A trained replacement must agree before the change is confirmed.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(17, 'True/False/Not Given', 'Every package weighing less than 15 kilograms must be lifted without a trolley.', 'NOT GIVEN', 'Text B', 'The policy describes when to use a trolley but does not state that lighter packages must be lifted without one.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(18, 'True/False/Not Given', 'A minor strain should be reported before an employee leaves work.', 'TRUE', 'Text B', 'All strains should be reported before leaving, even if pain seems minor.', ['TRUE', 'FALSE', 'NOT GIVEN']),
            readingQuestion(19, 'Matching Information', 'Which text explains how staff should report a late arrival?', 'A', 'Text A', 'Delayed staff telephone the shift coordinator before the shift begins.', ['A', 'B', 'C']),
            readingQuestion(20, 'Matching Information', 'Which text describes a practical assessment during induction?', 'B', 'Text B', 'New staff demonstrate safe lifting during induction.', ['A', 'B', 'C']),
            readingQuestion(21, 'Matching Information', 'Which text allows a gradual return after parental leave?', 'C', 'Text C', 'The family-support policy allows a return over up to four weeks.', ['A', 'B', 'C']),
            readingQuestion(22, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. A delay of more than ten minutes should be reported to the shift ______.', 'coordinator', 'Text A', 'Staff telephone the shift coordinator if delayed by more than ten minutes.', undefined, 'text'),
            readingQuestion(23, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. A trolley is required for loads above ______ kilograms.', '15', 'Text B', 'The lifting policy specifies loads above 15 kilograms.', undefined, 'text'),
            readingQuestion(24, 'Note Completion', 'Complete the notes. Use NO MORE THAN TWO WORDS from the texts. Travel or materials receipts are submitted within ______ days.', '20', 'Text C', 'Receipts must be submitted within 20 days.', undefined, 'text'),
            readingQuestion(25, 'Multiple Choice', 'What is the minimum notice for a shift-swap request?', 'C', 'Text A', 'Requests are submitted at least 48 hours beforehand.', ['A. 10 minutes', 'B. 24 hours', 'C. 48 hours', 'D. One week']),
            readingQuestion(26, 'Multiple Choice', 'When is annual manual-handling refresher instruction held?', 'D', 'Text B', 'The annual refresher instruction is held in March.', ['A. January', 'B. February', 'C. April', 'D. March']),
            readingQuestion(27, 'Multiple Choice', 'What must happen before an employee books a development course?', 'A', 'Text C', 'A manager must approve the course before booking.', ['A. Manager approval', 'B. A return-to-work meeting', 'C. A roster change', 'D. A medical test'])
          ]
        },
        {
          title: 'Section 3: The Community Archive in a Former Station',
          meta: 'General Training · General-interest article · Paragraphs A–F · Questions 28–40',
          paragraphs: [
            { label: 'A', text: `When the old Calder Street railway station closed, its platforms were cleared and the ticket office stood unused for nearly a decade. A neighbourhood group proposed turning the building into a small public archive. The idea was not to create a complete history of the railway, which would have required resources the volunteers did not have. Instead, they wanted a place where residents could share photographs, work records and memories connected to the district. The project began with a folding table and a notice in the local paper inviting people to bring copies of material rather than risking the loss of family originals. The building's location mattered: passengers from several surrounding villages passed through it, and its platforms connected work, education and family visits. A timetable or fare notice can help establish a date, although it may not explain why a particular journey mattered to one family.` },
            { label: 'B', text: `The first collection grew slowly. Some former railway workers were eager to talk, while others worried that an interview might reveal private details about colleagues. Organisers offered contributors the choice of being named, using a first name only or remaining anonymous. They also asked permission before displaying each item and kept a record of any conditions. These conversations took longer than scanning photographs, but they helped establish trust. The group learned that a person might agree to donate a copy but not to publish an audio recording, so permission was recorded separately for each form of use. Volunteers first sorted material by broad theme, then added dates and place names where the evidence was clear rather than guessing from appearance alone. The archive keeps a record of each item's source so that future visitors can distinguish donated material from later interpretation.` },
            { label: 'C', text: `Volunteers catalogued the material using a simple card system before moving the records into a searchable computer database. Each item received a date estimate, description and source, with uncertainty noted rather than hidden. A photograph thought to show a station strike was later identified as a routine maintenance stoppage. Because the catalogue preserved the original description alongside the correction, visitors could see how the interpretation changed. The archive invited local history students to help check names and dates, but it did not treat a computer entry as proof. Whenever possible, volunteers compared accounts with newspapers and company documents. An item without a known owner may still be displayed, but the archive records uncertainty and avoids presenting an attractive story as established fact. Where ownership cannot be established, staff explain the steps taken to trace it and invite anyone with relevant information to come forward.` },
            { label: 'D', text: `The former ticket office was not an ideal storage room. Its windows admitted damp air, and the floor became cold in winter. The group raised money for shelving and a small climate monitor, but could not afford a full conservation system. Paper documents were kept in protective folders and valuable originals were placed in a regional archive with better conditions. The local room displayed copies and digital images. This arrangement limited what visitors could handle, yet it reduced the chance that community enthusiasm would unintentionally damage fragile material. Visitors can hear short recordings at listening stations, while a printed index offers access to people who prefer not to use a screen. This combination lets visitors move between a recorded voice and a written source without requiring specialist knowledge of archival systems.` },
            { label: 'E', text: `The archive also became a venue for activities that were not strictly historical. Retired staff ran occasional talks about railway jobs, and school classes used the collection to discuss how transport shaped local growth. A few younger residents began recording interviews in languages spoken at home, revealing that the neighbourhood’s story extended beyond the railway workforce. The organisers did not attempt to translate every recording immediately; they first created summaries and invited speakers to review how their words were represented. The archive’s public role therefore developed through relationships as much as through its shelves. Local schools borrow copies for projects about transport and employment, giving pupils a way to connect personal recollections with wider historical change. Teachers can use these materials to discuss how work changed as local transport links expanded or declined.` },
            { label: 'F', text: `After several years, the group concluded that a community archive succeeds less by accumulating the largest possible number of objects than by caring for them and making their context accessible. Some questions remain unanswered, and not every resident has contributed. The volunteers maintain a list of gaps and revisit it when new material appears. They also keep a clear route for correcting descriptions or withdrawing a contribution. The former station has not recovered its old function, but it now provides a place where the area’s different experiences can be encountered without pretending that one collection tells the whole story. The archive also provides a meeting place where former railway workers and younger residents can compare what they know about the station. The conversations are not treated as final evidence, but they can prompt new donations and questions for the collection.` }
          ],
          questions: [
            readingQuestion(28, 'Yes/No/Not Given', 'The archive project aimed to create a complete history of the railway.', 'NO', 'Paragraph A', 'The organisers explicitly did not aim to create a complete railway history.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(29, 'Yes/No/Not Given', 'Contributors could choose to remain anonymous.', 'YES', 'Paragraph B', 'The group offered anonymity as one of three naming options.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(30, 'Yes/No/Not Given', 'The volunteers could afford a complete climate-control system for the station.', 'NO', 'Paragraph D', 'The group could not afford a full conservation system.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(31, 'Yes/No/Not Given', 'Every recording in languages spoken at home has already been translated.', 'NO', 'Paragraph E', 'The organisers had not translated every recording immediately.', ['YES', 'NO', 'NOT GIVEN']),
            readingQuestion(32, 'Matching Information', 'Which paragraph describes a change in the interpretation of a photograph?', 'C', 'Paragraph C', 'The strike photograph was later identified as a maintenance stoppage.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(33, 'Matching Information', 'Which paragraph explains why some original documents were moved elsewhere?', 'D', 'Paragraph D', 'Fragile originals went to a regional archive with better storage conditions.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(34, 'Matching Information', 'Which paragraph says the archive keeps track of unanswered questions?', 'F', 'Paragraph F', 'The group maintains a list of gaps and revisits it when new material appears.', ['A', 'B', 'C', 'D', 'E', 'F']),
            readingQuestion(35, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Residents were asked to bring copies rather than ______ originals.', 'family', 'Paragraph A', 'The notice asked residents to bring copies instead of risking family originals.', undefined, 'text'),
            readingQuestion(36, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. Permission was recorded separately for each form of ______.', 'use', 'Paragraph B', 'The organisers recorded permission for each form of use separately.', undefined, 'text'),
            readingQuestion(37, 'Summary Completion', 'Complete the summary. Use NO MORE THAN TWO WORDS from the passage. The archive kept uncertainty in its catalogue rather than hiding it in a date ______.', 'estimate', 'Paragraph C', 'The catalogue recorded date estimates and noted uncertainty.', undefined, 'text'),
            readingQuestion(38, 'Multiple Choice', 'Why did the archive use copies for local display?', 'B', 'Paragraph D', 'Copies reduced the risk of damaging fragile originals in a damp, cold room.', ['A. The originals were all railway property', 'B. The room could damage fragile originals', 'C. Visitors refused to handle copies', 'D. The regional archive required it']),
            readingQuestion(39, 'Multiple Choice', 'What did the group learn about permission?', 'C', 'Paragraph B', 'Permission to donate a copy did not necessarily mean permission to publish a recording.', ['A. One signature permits every future use', 'B. Only named contributors may donate', 'C. Permission can differ for different uses', 'D. Interviews should not be recorded']),
            readingQuestion(40, 'Multiple Choice', 'What does the writer see as the archive’s central achievement?', 'D', 'Paragraph F', 'It makes varied experiences accessible while acknowledging gaps and limits.', ['A. Restoring train service', 'B. Replacing regional archives', 'C. Collecting every possible object', 'D. Making different local experiences accessible with context'])
          ]
        }
      ]
    });

    function listeningItems(rows) {
      return rows.map((row, index) => ({
        num: index + 1,
        text: row[0],
        answer: row[1],
        exp: row[2]
      }));
    }

    DATA_BANK.academic.listening = [
      {
        id: 'acad-l1',
        title: 'Academic Listening Paper 1: Coastal Research and City Design',
        transcript: `Section 1 — Field station booking. Receptionist: North Shore Marine Field Station, good morning. Caller: Hello, I would like to reserve a cabin for a research visit. Receptionist: Certainly. What dates are you considering? Caller: Three nights from the fourteenth of June. Receptionist: Cabin 7 is available. It costs eighty-five pounds per night, and we take a forty-pound key deposit, returned when you check out. Caller: That is fine. When is the safety briefing? Receptionist: At nine o'clock on the first morning in the laboratory. Please bring closed shoes and collect your visitor badge from reception before then. Caller: I will. Is breakfast included? Receptionist: No, but the small cafe opens at seven thirty.\n\nSection 2 — Harbour visitor information. Guide: Welcome to the harbour centre. Our electric shuttle boats leave every twenty minutes from Pier B. The last departure is at half past four, so please be back at the landing stage ten minutes beforehand. Life vests are compulsory on the lower deck, and staff can lend you binoculars at no charge. The blue route takes forty minutes and passes the old lighthouse; the green route is shorter and stays inside the sheltered bay. The visitor centre closes at six, although the gift shop shuts at half past five. If the wind becomes strong, all boat trips are suspended and tickets can be exchanged at the information desk.\n\nSection 3 — Student research meeting. Tutor: How is the seagrass project going? Student 1: We have survey data from twelve sites, but we need to narrow the question. Student 2: I suggest comparing carbon burial rates. Some healthy meadows can bury carbon up to thirty-five times faster than tropical rainforests. Tutor: Good, but distinguish that rate from total storage. Which variable will you control? Student 1: Salinity. We will group the sites by the salinity readings taken in April. Student 2: Malik has agreed to check the calculations, and I will prepare the maps. Tutor: Please submit the first draft by the eighteenth of May. The final presentation is on the twenty-sixth, not the twenty-fifth as shown on the old notice.\n\nSection 4 — Lecture on flood-resilient streets. Lecturer: A sponge-city street is designed to slow and store rainfall rather than sending it immediately into a drain. Permeable pavement lets water pass through joints into a gravel reservoir below the surface. In a monitored district, this design reduced peak surface flow by sixty per cent during ordinary storms. The first demonstration block opened in 2018. It is not maintenance-free: crews remove sediment from the joints every spring, and inspectors check the underground reservoir after unusually heavy rain. Trees add shade, but their roots need a separate soil channel so that they do not damage the pavement. The system is most effective when several blocks connect to a planted rain garden.`,
        questions: listeningItems([
          ['How many nights is the cabin reserved for?', 'three', 'The caller requests three nights.'],
          ['Which cabin is available?', '7', 'The receptionist offers Cabin 7.'],
          ['What is the nightly price in pounds?', '85', 'The stated rate is eighty-five pounds per night.'],
          ['How much is the refundable key deposit?', '40', 'A forty-pound key deposit is returned at check-out.'],
          ['At what time is the safety briefing?', '9:00', 'The briefing starts at nine o’clock.'],
          ['How often do the shuttle boats leave?', '20 minutes', 'Boats leave every twenty minutes.'],
          ['From which pier do the boats depart?', 'B', 'The guide identifies Pier B.'],
          ['What time is the last departure?', '4:30', 'The last departure is at half past four.'],
          ['Which safety item is compulsory on the lower deck?', 'life vest', 'Life vests are compulsory there.'],
          ['What can visitors borrow without charge?', 'binoculars', 'The centre lends binoculars free of charge.'],
          ['How many survey sites are in the student data?', '12', 'The students have data from twelve sites.'],
          ['What rate will the students compare?', 'carbon burial', 'They decide to compare carbon burial rates.'],
          ['How many times faster can healthy meadows bury carbon?', '35', 'The tutor cites a rate up to thirty-five times faster.'],
          ['Which variable will the students control?', 'salinity', 'They will group sites using salinity readings.'],
          ['By what date is the first draft due?', '18 May', 'The tutor gives the eighteenth of May deadline.'],
          ['What material lies beneath the permeable pavement?', 'gravel', 'Water passes into an underground gravel reservoir.'],
          ['By what percentage did peak surface flow fall?', '60%', 'The monitored district recorded a sixty per cent reduction.'],
          ['In what year did the demonstration block open?', '2018', 'The first demonstration block opened in 2018.'],
          ['When do crews clear sediment from pavement joints?', 'every spring', 'The lecture says crews do this every spring.'],
          ['What planted feature can connected streets drain into?', 'rain garden', 'Several blocks connect to a planted rain garden.']
        ])
      },
      {
        id: 'acad-l2',
        title: 'Academic Listening Paper 2: Archaeology and Materials Science',
        transcript: `Section 1 — Field school registration. Coordinator: Welcome to the Calder Valley Archaeology Field School. Your registration number is AV 284. The tool deposit is forty pounds and is fully refunded when the trowel and brush are returned on the final Friday. The bus leaves the museum at seven fifteen each morning; please arrive ten minutes early. Lunch is not provided on site, but drinking water is available. Student: Do we need our own gloves? Coordinator: Yes, bring leather work gloves. We supply safety glasses. Your first group meets in the museum courtyard, not at the excavation gate.\n\nSection 2 — Site orientation. Site lead: The excavation has four trenches. Trench 3 is closed to general visitors because its limestone edge is unstable; only certified surveyors may enter it. The public route begins beside the old mill and follows the marked gravel path. Do not cross the orange rope, even for photographs. The finds tent is open from ten until three. If you discover an object, leave it where it is and call the recording team using extension 214. The site has no mobile signal, but the radio point beside the water tank works throughout the day.\n\nSection 3 — Student seminar. Tutor: Your dating report compares charcoal samples with pottery shards. Which should provide the primary dates? Student: The charcoal, because it came from a sealed hearth layer. Tutor: Correct. Surface pottery can be moved by later activity. Use the laboratory's calibration curve, and state the uncertainty range rather than giving a single exact year. Your group has six samples, not eight; two were contaminated and removed from the set. Priya will prepare the diagram, while Daniel checks the references. Submit the revised report to the course portal by 3 June.\n\nSection 4 — Lecture on ancient bronze. Lecturer: Bronze is an alloy of copper and tin. For the blades discussed today, the experimental mixture used one part tin to nine parts copper. Increasing the tin fraction can make an edge harder, but too much makes the metal brittle. Smiths heated the metals in a charcoal-fired furnace and poured the liquid alloy into a clay mould. Repeated hammering after cooling improved the blade's shape. The workshop's analysis found trace arsenic in one sample, but this was an impurity rather than a deliberate ingredient. The discovery illustrates why composition and manufacturing evidence must be considered together.`,
        questions: listeningItems([
          ['What is the student registration number?', 'AV 284', 'The coordinator gives registration number AV 284.'],
          ['How much is the refundable tool deposit?', '40 pounds', 'The tool deposit is forty pounds.'],
          ['On which day are tools returned?', 'Friday', 'They are returned on the final Friday.'],
          ['At what time does the bus leave?', '7:15', 'The bus departs at seven fifteen.'],
          ['What kind of gloves should students bring?', 'leather', 'The coordinator asks students to bring leather work gloves.'],
          ['Which trench is closed to general visitors?', '3', 'Trench 3 is restricted.'],
          ['What marks the public walking route?', 'gravel path', 'The route follows the marked gravel path.'],
          ['Which extension should be called for a discovery?', '214', 'The recording team is reached at extension 214.'],
          ['Where is the working radio point?', 'beside the water tank', 'The radio point is beside the water tank.'],
          ['What time does the finds tent close?', '3', 'It closes at three o’clock.'],
          ['Which sample type should provide the primary dates?', 'charcoal', 'The tutor confirms that charcoal is primary.'],
          ['How many samples remain in the student group?', 'six', 'The group has six samples after two were removed.'],
          ['Why were two samples removed?', 'contaminated', 'The tutor says they were contaminated.'],
          ['By what date is the revised report due?', '3 June', 'The deadline is 3 June.'],
          ['Who will prepare the diagram?', 'Priya', 'Priya takes responsibility for the diagram.'],
          ['Which two metals make up bronze?', 'copper and tin', 'The lecture defines bronze as copper and tin.'],
          ['What is the tin-to-copper ratio in the blade experiment?', '1 to 9', 'The experimental mixture has one part tin to nine parts copper.'],
          ['What happens if the tin fraction becomes too high?', 'the metal becomes brittle', 'Excess tin makes the alloy brittle.'],
          ['What kind of mould received the liquid alloy?', 'clay', 'The lecturer says it was poured into a clay mould.'],
          ['Was arsenic a deliberate ingredient in the analysed sample?', 'no', 'The trace arsenic was an impurity, not a deliberate ingredient.']
        ])
      }
    ];

    DATA_BANK.general.listening = [
      {
        id: 'gen-l1',
        title: 'General Training Listening Paper 1: Moving Home and Workplace Induction',
        transcript: `Section 1 — Rental enquiry. Agent: Maple Street Lettings, how can I help? Caller: I am moving to Brookdale for a new job and need a one-bedroom flat. Agent: We have a furnished flat at 18 Cedar Lane. The lease begins on the first of October and the rent is nine hundred and fifty dollars a month. Electricity and water are billed separately. Caller: Is there a deposit? Agent: A security deposit of six hundred dollars, plus a one-time cleaning fee of eighty dollars. The flat is on the second floor, and the nearest bus stop is called Library Square. You can collect the keys from our office between two and five on moving day. Caller: I will bring my identification and the signed inventory.\n\nSection 2 — Workplace induction. HR manager: Welcome to Northstar Design. Your staff parking pass is issued at Desk 2 on the ground floor. The building opens at eight, although the reception desk is staffed from half past eight. New employees attend fire training in Room 14 on Wednesday at ten. The staff kitchen is on Level 3, and lockers are available beside the changing room. Please use the east entrance while the main doors are being repaired. The company shuttle leaves for the station at quarter past five and quarter to six. If you cycle to work, secure racks are behind the east entrance.\n\nSection 3 — Community course discussion. Adviser: You asked about evening courses. The digital photography class meets on Tuesdays for six weeks, beginning 12 September. It is held in Studio 5 at the arts centre. The fee is one hundred and twenty dollars, and cameras can be borrowed for a twenty-dollar deposit. Student: I work until six. Adviser: The class begins at six thirty, so that should be manageable. Please bring a memory card, but the tutor provides tripods. The final session includes a small exhibition for family and friends. Registration closes on 4 September, and the first meeting covers camera settings rather than photo editing.\n\nSection 4 — Community garden briefing. Organiser: The Riverside Community Garden has forty plots. Members pay thirty dollars for the year, which includes shared compost but not seeds. The water tanks are beside the tool shed. A volunteer rota operates on Saturday mornings from nine until eleven. Gardeners should label their own tools and keep the main path clear for wheelbarrows. This season we are growing beans, chard and tomatoes; the northern beds are reserved for herbs. A rainwater collection workshop will take place in the library hall on 22 April. Please return the plot application to the community office, not the library.`,
        questions: listeningItems([
          ['What size of flat is the caller looking for?', 'one-bedroom', 'The caller asks for a one-bedroom flat.'],
          ['What is the flat number on Cedar Lane?', '18', 'The agent gives the address as 18 Cedar Lane.'],
          ['When does the lease begin?', '1 October', 'The lease starts on the first of October.'],
          ['How much is the monthly rent?', '950 dollars', 'The rent is nine hundred and fifty dollars monthly.'],
          ['What is the one-time cleaning fee?', '80 dollars', 'The cleaning fee is eighty dollars.'],
          ['On which floor is the flat?', 'second', 'The flat is on the second floor.'],
          ['At which desk is a parking pass issued?', 'Desk 2', 'HR directs staff to Desk 2.'],
          ['In which room is fire training held?', 'Room 14', 'The training is in Room 14.'],
          ['On which level is the staff kitchen?', 'Level 3', 'The kitchen is on Level 3.'],
          ['At what time does the first station shuttle leave?', '5:15', 'The first shuttle departs at quarter past five.'],
          ['On which day does the photography class meet?', 'Tuesday', 'The class meets on Tuesdays.'],
          ['How many weeks does the course last?', 'six', 'The course runs for six weeks.'],
          ['In which studio is the class held?', 'Studio 5', 'The class is in Studio 5.'],
          ['How much is the course fee?', '120 dollars', 'The fee is one hundred and twenty dollars.'],
          ['What must students bring to class?', 'memory card', 'Students should bring a memory card.'],
          ['How many plots are in the community garden?', '40', 'The garden has forty plots.'],
          ['How much is the annual membership?', '30 dollars', 'The yearly fee is thirty dollars.'],
          ['Where are the water tanks?', 'beside the tool shed', 'The tanks are beside the tool shed.'],
          ['When does the volunteer rota take place?', 'Saturday mornings', 'The rota runs on Saturday mornings.'],
          ['Where should the plot application be returned?', 'community office', 'The organiser says to return it to the community office.']
        ])
      }
    ];

    DATA_BANK.academic.writing[0].model = `The information compares the proportion of electricity generated from renewable sources in 2015 and 2025, while also identifying changes in the contribution of individual sources. Overall, renewables became substantially more important over the period: their share rose from 22% to 48%, an increase of 26 percentage points. Solar power experienced the fastest growth, whereas coal generation declined.\n\nIn 2015, renewable sources accounted for just over one fifth of total electricity production. This left conventional fuels, including coal, responsible for the clear majority of supply. Over the following decade, the renewable proportion more than doubled. By 2025 it represented almost half of all electricity, showing a marked change in the generation mix.\n\nThe growth was not evenly distributed among renewable technologies. Solar was the fastest-growing source, indicating that its contribution expanded more quickly than that of the other categories shown. At the same time, coal moved in the opposite direction and declined. These contrasting trends suggest that the increase in clean generation coincided with a reduced reliance on coal. The figures provided do not specify exact values for each individual source, so no precise ranking beyond the stated solar growth can be made. Nevertheless, the overall pattern is clear: electricity generation shifted decisively towards renewables between 2015 and 2025.`;
    DATA_BANK.academic.writing[1].model = `Whether universities should concentrate on practical employment skills or theoretical research is widely debated. Although graduates need abilities that transfer directly to the workplace, I disagree that universities should give practical training priority at the expense of research. The strongest institutions connect the two.\n\nPractical learning has clear value. Employers often expect graduates to communicate, analyse information and use specialist tools from their first day. Placements, laboratories and industry projects allow students to practise these skills in realistic settings. Such experience can make the transition from education to employment smoother, particularly in fields where procedures and technology change rapidly. A course that ignores professional practice may leave capable students uncertain about how to apply what they have learned.\n\nHowever, theoretical research is not an optional luxury. It explains why established methods work, tests their limits and creates knowledge from which new industries may emerge. Many practical solutions began as ideas with no immediate commercial application. If universities focused only on current vacancies, they could train students for existing jobs while neglecting the discoveries needed for future work. Research also teaches learners to question evidence, design investigations and reason independently—abilities that are useful in every profession.\n\nThe apparent choice between these aims is therefore misleading. Universities should build practical projects on a rigorous academic foundation. For example, students can study the principles behind a technology and then apply them in a supervised placement or design brief. Employers can contribute current problems, while researchers ensure that solutions are tested rather than merely adopted.\n\nIn conclusion, employability deserves serious attention, but it should complement rather than displace theoretical research. A balanced education prepares graduates to perform well today and to adapt when the nature of work changes.`;
    DATA_BANK.general.writing[0].model = `Dear Mr Taylor,\n\nI am writing to let you know that the heating unit in my apartment, 4B at 18 Cedar Lane, stopped working yesterday evening. I checked the thermostat and the circuit breaker, but neither action restored the heat. The display is blank, and the radiators remain cold throughout the flat.\n\nAs the temperature has fallen considerably this week, I would be grateful if you could arrange an inspection and repair as soon as possible. I am generally at home before 8:30 a.m. and after 5:30 p.m. on weekdays. If a technician needs access during the day, please let me know in advance and I can ask a neighbour to meet them. I have placed a towel beneath the unit because a small amount of water appeared near the pipe; I have not attempted to open the casing.\n\nCould you please confirm when the repair can be carried out and whether I should contact the building maintenance office directly? I have attached a photograph of the unit and can provide any further details required. Thank you for your prompt attention to this problem.\n\nYours sincerely,\nAlex Morgan`;
    DATA_BANK.general.writing[1].model = `Remote work has become a regular arrangement for many employees, and opinions differ about whether its advantages outweigh its disadvantages. In my view, working from home offers greater benefits overall, provided that employers make deliberate efforts to maintain communication and team relationships.\n\nThe clearest advantage is the time and money saved by avoiding a daily commute. Employees can use this time for work, family responsibilities or rest, while fewer journeys can reduce congestion and transport emissions. Home working also gives people more control over their environment. For tasks requiring concentration, the ability to organise a quiet workspace may improve productivity. In addition, companies can recruit from a wider geographical area, which benefits applicants who live far from major offices or have mobility constraints.\n\nNevertheless, remote work can create genuine difficulties. Informal conversations happen less often, so new colleagues may take longer to build relationships and obtain quick advice. Some employees also find it difficult to separate work from personal life, particularly when they lack a dedicated workspace. These problems can result in isolation or longer working hours if expectations are unclear.\n\nSuch disadvantages are manageable rather than inevitable. Teams can agree on core hours, schedule purposeful face-to-face meetings and document decisions so that remote employees are not excluded. Managers should assess results instead of rewarding online availability, and workers should be encouraged to take breaks and finish at a consistent time. A hybrid schedule can preserve collaboration while retaining the focus and flexibility of home working.\n\nIn conclusion, remote work brings risks to communication and work-life boundaries, but sensible policies can reduce them. Because the gains in flexibility, commuting time and access to employment are substantial, I believe its advantages outweigh its disadvantages for most workers.`;

    DATA_BANK.academic.speaking = {
      parts: [
        { title: 'Part 1 — Introduction and interview', questions: ['What subject or kind of work are you involved in?', 'How often do you use technology to study or work?', 'Do you prefer working alone or with other people? Why?', 'What skill would you like to learn in the future?'] },
        { title: 'Part 2 — Individual long turn', questions: ['Describe a scientific discovery or piece of technology that changed how people study or work. Say what it is, when you first learned about it, how people use it, and explain why it has had an important effect.'] },
        { title: 'Part 3 — Discussion', questions: ['How should governments decide which scientific research to fund?', 'Do technological inventions always improve people’s quality of life?', 'Should universities cooperate more closely with private companies?', 'How might artificial intelligence change professional work over the next twenty years?'] }
      ]
    };
    DATA_BANK.general.speaking = {
      parts: [
        { title: 'Part 1 — Introduction and interview', questions: ['Do you live in a house or an apartment?', 'What do you like about the neighbourhood where you live?', 'How often do you speak with your neighbours?', 'What kinds of public transport are available near your home?'] },
        { title: 'Part 2 — Individual long turn', questions: ['Describe a helpful neighbour or co-worker you know well. Say how you met, what this person did to help, and explain why you appreciate them.'] },
        { title: 'Part 3 — Discussion', questions: ['Why is cooperation important in a community?', 'How can cities encourage people to know their neighbours?', 'Should employers provide support when staff face personal difficulties?', 'Do people help one another more in small towns than in large cities?'] }
      ]
    };

    /* Isolated Track State */
    const emptyTrackState = () => ({ history: [], mistakeDNA: {}, progress: {}, dailyGoal: { date: '', done: {} } });
    let appState = loadAppState();
    let activeTrack = 'academic';
    let rPaperIdx = 0, rPassageIdx = 0, rAnswers = {}, rFlags = {}, rHighlights = {}, rNotes = {}, rSubmitted = false, rResult = null, rTime = 3600, rInterval = null;
    let lPaperIdx = 0;
    let wTaskIdx = 0;
    let sInterval = null, sTime = 60;
    let lockedInterval = null, lockedTime = 3600, anxietyMode = false, audioCtx = null;
    let localAudioUrl = null;
    let speakingStream = null, speakingRecorder = null, speakingChunks = [], speakingRecordingInterval = null;
    let speakingAudioUrl = null, speakingRecognition = null, speakingRecordingStartedAt = 0;
    let speakingTranscriptBase = '', speakingFinalTranscript = '', speakingResponseSource = 'typed';
    const SKILLS = ['reading', 'listening', 'writing', 'speaking'];
    const skillFlowState = Object.fromEntries(SKILLS.map(skill => [skill, { phase: 'tests', testIndex: 0, mode: '', search: '', page: 0 }]));
    const generatedTestCatalogs = new Map();
    let activeSkill = null;
    let activeSkillTest = null;
    let activeSkillContent = null;
    let workspaceClockInterval = null, workspaceClockRemaining = 0, workspaceClockDuration = 0, workspaceClockSkill = '';

    function skillTitle(skill) {
      return skill.charAt(0).toUpperCase() + skill.slice(1);
    }

    function getGeneratedCatalog(track, skill) {
      const key = `${track}:${skill}`;
      if (!generatedTestCatalogs.has(key)) {
        generatedTestCatalogs.set(key, ENGKITOB_BANK.buildCatalog(track, skill));
      }
      return generatedTestCatalogs.get(key);
    }

    function getSkillTests(skill) {
      const bank = DATA_BANK[activeTrack];
      let existing = [];
      if (skill === 'reading') return bank.reading.map(paper => ({
        id: paper.id,
        title: paper.title,
        detail: `${paper.passages.length} passages · ${paper.passages.reduce((count, passage) => count + passage.questions.length, 0)} questions · 60 minutes`,
        source: 'existing',
        baseIndex: bank.reading.indexOf(paper),
        track: activeTrack
      })).concat(getGeneratedCatalog(activeTrack, skill));
      if (skill === 'listening') existing = bank.listening.map((paper, baseIndex) => ({
        id: paper.id || `${activeTrack}-listening-base-${baseIndex + 1}`,
        title: paper.title,
        detail: `${Math.min(4, Math.max(1, Math.ceil(paper.questions.length / 5)))} sections · ${paper.questions.length} questions · 4 accent options`,
        source: 'existing',
        baseIndex,
        track: activeTrack
      }));
      else if (skill === 'writing') existing = [{
        id: `${activeTrack}-writing-base-001`,
        title: `${activeTrack === 'academic' ? 'Academic' : 'General Training'} Writing Paper 1`,
        detail: `${bank.writing.length} tasks · ${bank.writing.map(task => `${task.label} (${task.target}+ words)`).join(' · ')}`,
        source: 'existing',
        baseIndex: 0,
        track: activeTrack
      }];
      else if (skill === 'speaking') existing = [{
        id: `${activeTrack}-speaking-base-001`,
        title: `${activeTrack === 'academic' ? 'Academic' : 'General Training'} Speaking Paper 1`,
        detail: `${bank.speaking.parts.length} parts · 1-minute preparation · 2-minute long turn`,
        source: 'existing',
        baseIndex: 0,
        track: activeTrack
      }];
      if (!['listening', 'writing', 'speaking'].includes(skill)) return [];
      return existing.concat(getGeneratedCatalog(activeTrack, skill));
    }

    function getSkillTestContent(skill, test) {
      if (!test) return null;
      if (test.source === 'generated') return ENGKITOB_BANK.buildTest(test.track, skill, test.generatedIndex);
      const bank = DATA_BANK[test.track];
      if (skill === 'reading') return bank.reading[test.baseIndex];
      if (skill === 'listening') return bank.listening[test.baseIndex];
      if (skill === 'writing') return { id: test.id, title: test.title, writing: bank.writing };
      if (skill === 'speaking') return { id: test.id, title: test.title, speaking: bank.speaking };
      return null;
    }

    function getCurrentSkillTestId(skill) {
      return activeSkill === skill && activeSkillContent
        ? activeSkillContent.id || (activeSkillTest && activeSkillTest.id)
        : `${activeTrack}-${skill}-base`;
    }

    function getCurrentSkillTestTitle(skill) {
      return activeSkill === skill && activeSkillTest
        ? activeSkillTest.title
        : `${activeTrack === 'academic' ? 'Academic' : 'General Training'} ${skillTitle(skill)}`;
    }

    function getWritingTasks() {
      return activeSkill === 'writing' && activeSkillContent
        ? activeSkillContent.writing
        : DATA_BANK[activeTrack].writing;
    }

    function getListeningTest() {
      return activeSkill === 'listening' && activeSkillContent
        ? activeSkillContent
        : DATA_BANK[activeTrack].listening[lPaperIdx] || DATA_BANK[activeTrack].listening[0];
    }

    function getSpeakingTest() {
      return activeSkill === 'speaking' && activeSkillContent
        ? activeSkillContent.speaking
        : DATA_BANK[activeTrack].speaking;
    }

    function setupSkillWorkspaces() {
      SKILLS.forEach(skill => {
        const section = document.getElementById(`${skill}-section`);
        const flow = document.createElement('div');
        flow.className = 'skill-flow';
        flow.id = `skill-flow-${skill}`;
        const workspace = document.createElement('div');
        workspace.className = 'skill-workspace-content';
        while (section.firstChild) workspace.appendChild(section.firstChild);
        section.append(flow, workspace);
        renderSkillFlow(skill);
      });
      document.body.dataset.view = 'home';
    }

    function renderSkillFlow(skill) {
      const flow = document.getElementById(`skill-flow-${skill}`);
      if (!flow) return;
      const state = skillFlowState[skill];
      const tests = getSkillTests(skill);
      const testIndex = Math.min(state.testIndex, Math.max(tests.length - 1, 0));
      const selectedTest = tests[testIndex];
      const pageSize = 24;
      const filteredTests = tests.map((test, index) => ({ test, index })).filter(({ test }) =>
        !state.search || `${test.number || ''} ${test.title} ${test.topic || ''}`.toLocaleLowerCase().includes(state.search.trim().toLocaleLowerCase())
      );
      const pageCount = Math.max(1, Math.ceil(filteredTests.length / pageSize));
      state.page = Math.min(Math.max(state.page, 0), pageCount - 1);
      const pageItems = filteredTests.slice(state.page * pageSize, (state.page + 1) * pageSize);
      const isActive = state.phase === 'workspace';
      const stepLabel = isActive ? 'Step 3 · Test active' : state.phase === 'tests' ? 'Step 1 · Cambridge-style test list' : state.phase === 'mode' ? 'Step 2 · Choose a mode' : 'Step 3 · Ready to start';
      let stepContent = '';
      if (state.phase === 'tests') {
        stepContent = `<p class="skill-flow-copy">Choose an original ${activeTrack === 'academic' ? 'Academic' : 'General Training'} ${skillTitle(skill)} practice paper.</p>
          <div class="skill-test-filter"><label for="skill-test-search-${skill}">Search by test number or topic</label><input id="skill-test-search-${skill}" type="search" value="${escapeHTML(state.search)}" placeholder="e.g. 125 or urban forests" oninput="setSkillSearch('${skill}', this.value)" /><span>${filteredTests.length.toLocaleString()} tests</span></div>
          <div class="skill-test-list">${pageItems.map(({ test, index }) => `<button type="button" class="skill-test-card" aria-pressed="${index === testIndex}" onclick="selectSkillTest('${skill}', ${index})"><strong>${escapeHTML(test.title)}</strong><span>${escapeHTML(test.detail)}</span></button>`).join('')}</div>
          <div class="skill-test-pagination"><button type="button" class="btn btn-sm" onclick="changeSkillTestPage('${skill}', -1)" ${state.page === 0 ? 'disabled' : ''}>Previous</button><span>Page ${state.page + 1} of ${pageCount.toLocaleString()}</span><button type="button" class="btn btn-sm" onclick="changeSkillTestPage('${skill}', 1)" ${state.page >= pageCount - 1 ? 'disabled' : ''}>Next</button></div>`;
      } else if (state.phase === 'mode') {
        stepContent = `<p class="skill-flow-copy"><strong>${escapeHTML(selectedTest.title)}</strong><br/>${escapeHTML(selectedTest.detail)}</p>
          <p class="skill-flow-copy">Select how you want to practise this paper.</p>
          <div class="skill-mode-list">
            <button type="button" class="skill-mode-card" aria-pressed="${state.mode === 'simulator'}" onclick="selectSkillMode('${skill}', 'simulator')"><strong>Simulator Mode</strong><span>Exam conditions, timed where applicable, with examiner scoring and a five-minute warning.</span></button>
            <button type="button" class="skill-mode-card" aria-pressed="${state.mode === 'simple'}" onclick="selectSkillMode('${skill}', 'simple')"><strong>Simple Mode</strong><span>Relaxed practice without a strict countdown; work at your pace and check responses when ready.</span></button>
          </div>`;
      } else if (state.phase === 'ready') {
        const modeName = state.mode === 'simulator' ? 'Simulator Mode' : 'Simple Mode';
        stepContent = `<p class="skill-flow-copy"><strong>${escapeHTML(selectedTest.title)}</strong><br/>${escapeHTML(selectedTest.detail)}</p>
          <p class="skill-flow-status">${modeName} selected. Start when you are ready.</p>`;
      } else {
        const modeName = state.mode === 'simulator' ? 'Simulator Mode' : 'Simple Mode';
        const clockVisible = state.mode === 'simulator' && (skill === 'listening' || skill === 'writing');
        stepContent = `<p class="skill-flow-copy"><strong>${escapeHTML(selectedTest.title)}</strong><br/>${modeName} · ${escapeHTML(selectedTest.detail)}</p>
          <div class="skill-flow-actions">
            <span class="skill-flow-status">${state.mode === 'simple' ? 'Relaxed practice · no strict countdown' : 'Exam session in progress'}</span>
            ${clockVisible ? `<div class="skill-simulator-clock" id="skill-simulator-clock"><span class="timer-pill" id="skill-workspace-timer" aria-live="polite">${fmtTime(workspaceClockRemaining)}</span><button type="button" class="btn btn-sm" id="skill-workspace-timer-btn" onclick="toggleWorkspaceClock()">${workspaceClockInterval ? 'Pause' : workspaceClockRemaining < workspaceClockDuration ? 'Resume' : 'Pause'}</button></div>` : ''}
          </div>
          <div id="skill-simulator-warning" class="skill-simulator-warning ${clockVisible && workspaceClockRemaining <= 300 && workspaceClockRemaining > 0 ? 'visible' : ''}" role="alert">5 MINUTES REMAINING — Review your answers before time expires.</div>`;
      }

      const hasTest = !!selectedTest;
      const modeRequired = state.phase === 'ready';
      flow.innerHTML = `<div class="skill-flow-header">
          <div><div class="skill-flow-step">${stepLabel}</div><h3 class="skill-flow-title">${skillTitle(skill)} · ${activeTrack === 'academic' ? 'Academic' : 'General Training'}</h3></div>
          <div class="controls-group">
            ${isActive ? `<button type="button" class="btn btn-sm" onclick="backToSkillTests('${skill}')">Back to Tests</button>` : state.phase !== 'tests' ? `<button type="button" class="btn btn-sm" onclick="backToSkillTests('${skill}')">Back to Tests</button>` : ''}
            <button type="button" class="btn btn-sm" onclick="openHome()">Back to Home</button>
          </div>
        </div>
        ${stepContent}
        ${modeRequired && hasTest ? `<div class="skill-flow-actions"><button type="button" class="btn btn-primary" onclick="startSkillTest('${skill}')">Start Test</button></div>` : ''}`;
      const section = document.getElementById(`${skill}-section`);
      const workspace = section.querySelector('.skill-workspace-content');
      workspace.hidden = !isActive;
      section.dataset.skillActive = String(document.body.dataset.view === 'skill' && activeSkill === skill);
    }

    function setSkillSearch(skill, query) {
      if (!SKILLS.includes(skill) || activeSkill !== skill) return;
      skillFlowState[skill].search = String(query || '');
      skillFlowState[skill].page = 0;
      renderSkillFlow(skill);
      const search = document.getElementById(`skill-test-search-${skill}`);
      if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
    }

    function changeSkillTestPage(skill, offset) {
      if (!SKILLS.includes(skill) || activeSkill !== skill) return;
      skillFlowState[skill].page = Math.max(0, skillFlowState[skill].page + offset);
      renderSkillFlow(skill);
    }

    function pauseWorkspaceClock() {
      if (workspaceClockInterval) clearInterval(workspaceClockInterval);
      workspaceClockInterval = null;
      const button = document.getElementById('skill-workspace-timer-btn');
      if (button && workspaceClockRemaining > 0) button.textContent = 'Resume';
    }

    function stopWorkspaceClock() {
      pauseWorkspaceClock();
      workspaceClockRemaining = 0;
      workspaceClockDuration = 0;
      workspaceClockSkill = '';
    }

    function updateWorkspaceClock() {
      const timer = document.getElementById('skill-workspace-timer');
      const warning = document.getElementById('skill-simulator-warning');
      const button = document.getElementById('skill-workspace-timer-btn');
      if (timer) timer.textContent = fmtTime(workspaceClockRemaining);
      if (warning) warning.classList.toggle('visible', workspaceClockRemaining <= 300 && workspaceClockRemaining > 0);
      if (workspaceClockRemaining > 0) return;
      pauseWorkspaceClock();
      if (button) { button.textContent = 'Time ended'; button.disabled = true; }
      if (workspaceClockSkill === 'listening') checkListening();
      else if (workspaceClockSkill === 'writing' && document.getElementById('writing-input').value.trim()) checkWriting();
      else if (workspaceClockSkill === 'writing') showAppNotice('Writing time has ended. Add a response before requesting the examiner evaluation.');
    }

    function startWorkspaceClock(skill, seconds) {
      pauseWorkspaceClock();
      workspaceClockSkill = skill;
      workspaceClockDuration = seconds;
      workspaceClockRemaining = seconds;
      workspaceClockInterval = setInterval(() => {
        workspaceClockRemaining = Math.max(0, workspaceClockRemaining - 1);
        updateWorkspaceClock();
      }, 1000);
      updateWorkspaceClock();
    }

    function toggleWorkspaceClock() {
      if (workspaceClockInterval) {
        pauseWorkspaceClock();
        return;
      }
      if (workspaceClockRemaining <= 0) return;
      workspaceClockInterval = setInterval(() => {
        workspaceClockRemaining = Math.max(0, workspaceClockRemaining - 1);
        updateWorkspaceClock();
      }, 1000);
      const button = document.getElementById('skill-workspace-timer-btn');
      if (button) button.textContent = 'Pause';
    }

    function stopSkillActivity() {
      stopReadingTimer();
      pauseWorkspaceClock();
      stopSpeakingTimer();
      stopSpeakingRecording();
      stopListeningAudio();
    }

    function openHome() {
      stopSkillActivity();
      activeSkill = null;
      activeSkillTest = null;
      activeSkillContent = null;
      document.body.dataset.view = 'home';
      delete document.body.dataset.mode;
      SKILLS.forEach(skill => {
        const section = document.getElementById(`${skill}-section`);
        if (section) section.dataset.skillActive = 'false';
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openHistory() {
      openHome();
      document.getElementById('history-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function openSkill(skill) {
      if (!SKILLS.includes(skill)) return;
      stopSkillActivity();
      activeSkill = skill;
      activeSkillTest = null;
      activeSkillContent = null;
      skillFlowState[skill] = { phase: 'tests', testIndex: 0, mode: '', search: '', page: 0 };
      document.body.dataset.view = 'skill';
      delete document.body.dataset.mode;
      SKILLS.forEach(name => {
        const section = document.getElementById(`${name}-section`);
        if (section) section.dataset.skillActive = String(name === skill);
      });
      renderSkillFlow(skill);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function selectSkillTest(skill, index) {
      if (!SKILLS.includes(skill) || activeSkill !== skill) return;
      const tests = getSkillTests(skill);
      if (!tests[index]) return;
      skillFlowState[skill] = { phase: 'mode', testIndex: index, mode: '' };
      renderSkillFlow(skill);
    }

    function selectSkillMode(skill, mode) {
      if (!SKILLS.includes(skill) || activeSkill !== skill || !['simulator', 'simple'].includes(mode)) return;
      const state = skillFlowState[skill];
      if (!getSkillTests(skill)[state.testIndex]) return;
      state.mode = mode;
      state.phase = 'ready';
      renderSkillFlow(skill);
    }

    function backToSkillTests(skill) {
      if (!SKILLS.includes(skill) || activeSkill !== skill) return;
      stopSkillActivity();
      skillFlowState[skill].phase = 'tests';
      skillFlowState[skill].mode = '';
      activeSkillTest = null;
      activeSkillContent = null;
      document.body.dataset.mode = '';
      const section = document.getElementById(`${skill}-section`);
      section.querySelector('.skill-workspace-content').hidden = true;
      renderSkillFlow(skill);
    }

    function startSkillTest(skill) {
      if (!SKILLS.includes(skill) || activeSkill !== skill) return;
      const state = skillFlowState[skill];
      const test = getSkillTests(skill)[state.testIndex];
      if (!test || !['simulator', 'simple'].includes(state.mode)) return;
      stopSkillActivity();
      activeSkillTest = test;
      activeSkillContent = getSkillTestContent(skill, test);
      if (!activeSkillContent) {
        showAppNotice('The selected practice item could not be loaded. Please choose another test.');
        return;
      }
      document.body.dataset.mode = state.mode;
      state.phase = 'workspace';
      if (skill === 'reading') {
        rPaperIdx = test.source === 'existing' ? test.baseIndex : state.testIndex;
        resetReading();
      } else if (skill === 'listening') {
        lPaperIdx = test.source === 'existing' ? test.baseIndex : state.testIndex;
        initListening();
      } else if (skill === 'writing') {
        wTaskIdx = 0;
        initWriting();
      } else if (skill === 'speaking') {
        initSpeaking();
      }
      renderSkillFlow(skill);
      if (state.mode !== 'simulator') return;
      if (skill === 'reading') toggleReadingTimer();
      else if (skill === 'listening') startWorkspaceClock(skill, 30 * 60);
      else if (skill === 'writing') startWorkspaceClock(skill, 60 * 60);
      else if (skill === 'speaking') startSpeakingTimer(60, 'Prep Time');
      renderSkillFlow(skill);
    }

    function showAppNotice(message) {
      const notice = document.getElementById('app-notice');
      notice.textContent = message;
      notice.classList.add('visible');
    }

    function loadAppState() {
      const fallback = { academic: emptyTrackState(), general: emptyTrackState() };
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {};
        if (typeof saved !== 'object') return fallback;
        ['academic', 'general'].forEach(track => {
          let item = saved[track];
          try {
            const isolated = JSON.parse(localStorage.getItem(TRACK_STORAGE_KEYS[track]) || 'null');
            if (isolated && typeof isolated === 'object') item = isolated;
          } catch (error) {
            setTimeout(() => showAppNotice(`${track === 'academic' ? 'Academic' : 'General Training'} saved progress could not be read; the previous track backup is being used.`), 0);
          }
          if (!item || typeof item !== 'object') return;
          fallback[track] = {
            history: Array.isArray(item.history) ? item.history : [],
            mistakeDNA: item.mistakeDNA && typeof item.mistakeDNA === 'object' ? item.mistakeDNA : {},
            progress: item.progress && typeof item.progress === 'object' ? item.progress : {},
            dailyGoal: item.dailyGoal && typeof item.dailyGoal === 'object' ? item.dailyGoal : { date: '', done: {} }
          };
        });
        return fallback;
      } catch (error) {
        setTimeout(() => showAppNotice('Saved progress could not be read. A fresh, separate profile has been opened for each track.'), 0);
        return fallback;
      }
    }

    function saveAppState() {
      let failedTracks = [];
      ['academic', 'general'].forEach(track => {
        try {
          localStorage.setItem(TRACK_STORAGE_KEYS[track], JSON.stringify(appState[track]));
        } catch (error) {
          failedTracks.push(track === 'academic' ? 'Academic' : 'General Training');
        }
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (error) {
        failedTracks.push('shared legacy backup');
      }
      if (failedTracks.length) showAppNotice(`Progress could not be saved for ${failedTracks.join(' and ')}. Check browser storage permissions or available space.`);
    }

    function localDateKey() {
      const date = new Date();
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function recordDailyStudy(module) {
      const trackState = appState[activeTrack];
      if (!trackState.dailyGoal || typeof trackState.dailyGoal !== 'object') {
        trackState.dailyGoal = { date: '', done: {} };
      }
      if (trackState.dailyGoal.date !== localDateKey()) {
        trackState.dailyGoal = { date: localDateKey(), done: {} };
      }
      trackState.dailyGoal.done = trackState.dailyGoal.done || {};
      trackState.dailyGoal.done[module] = true;
    }

    function persistCurrentTrackProgress() {
      const trackState = appState[activeTrack];
      trackState.progress.reading = {
        contentVersion: READING_CONTENT_VERSION,
        paperIdx: rPaperIdx,
        passageIdx: rPassageIdx,
        answers: rAnswers,
        flags: rFlags,
        highlights: rHighlights,
        notes: rNotes,
        submitted: rSubmitted,
        result: rResult,
        time: rTime
      };
      trackState.progress.readingByTest = trackState.progress.readingByTest || {};
      if (activeSkill === 'reading' && activeSkillContent) {
        trackState.progress.readingByTest[activeSkillContent.id] = trackState.progress.reading;
      }
      if (activeSkill === 'listening' || activeSkill === null) {
        trackState.progress.listening = trackState.progress.listening || {};
        trackState.progress.listening.paperIdx = lPaperIdx;
        trackState.progress.listening.answersByPaper = trackState.progress.listening.answersByPaper || {};
        trackState.progress.listening.answersByPaper[getCurrentSkillTestId('listening')] =
          Array.from(document.querySelectorAll('#listening-questions input')).map(input => input.value);
      }
      if (activeSkill === 'writing' || activeSkill === null) {
        trackState.progress.writingDrafts = trackState.progress.writingDrafts || {};
        trackState.progress.writingDrafts[`${getCurrentSkillTestId('writing')}:${wTaskIdx}`] = document.getElementById('writing-input').value;
        trackState.progress.writingTaskIdx = wTaskIdx;
      }
      if (activeSkill === 'speaking' || activeSkill === null) {
        trackState.progress.speakingDrafts = trackState.progress.speakingDrafts || {};
        trackState.progress.speakingDrafts[getCurrentSkillTestId('speaking')] = document.getElementById('speaking-input').value;
        trackState.progress.speakingSources = trackState.progress.speakingSources || {};
        trackState.progress.speakingSources[getCurrentSkillTestId('speaking')] = speakingResponseSource;
        trackState.progress.speaking = document.getElementById('speaking-input').value;
        trackState.progress.pronunciation = document.getElementById('pronunciation-rating').value;
      }
      saveAppState();
    }

    function restoreTrackProgress(restoreReading) {
      const progress = appState[activeTrack].progress || {};
      if (restoreReading !== false) {
        let reading = progress.reading || {};
        if (reading.contentVersion !== READING_CONTENT_VERSION) {
          reading = {};
          progress.reading = reading;
        }
        rPaperIdx = Math.min(Math.max(Number(reading.paperIdx) || 0, 0), DATA_BANK[activeTrack].reading.length - 1);
        rPassageIdx = Number(reading.passageIdx) || 0;
        rAnswers = reading.answers && typeof reading.answers === 'object' ? reading.answers : {};
        rFlags = reading.flags && typeof reading.flags === 'object' ? reading.flags : {};
        rHighlights = reading.highlights && typeof reading.highlights === 'object' ? reading.highlights : {};
        rNotes = reading.notes && typeof reading.notes === 'object' ? reading.notes : {};
        rSubmitted = !!reading.submitted;
        rResult = reading.result || null;
        rTime = Number.isFinite(reading.time) ? Math.max(0, Math.min(3600, reading.time)) : 3600;
        if (rPassageIdx >= getReadingPaper().passages.length) rPassageIdx = 0;
      } else {
        rPaperIdx = 0; rPassageIdx = 0; rAnswers = {}; rFlags = {}; rHighlights = {}; rNotes = {};
        rSubmitted = false; rResult = null; rTime = 3600;
        progress.reading = {};
      }
      const listening = progress.listening || {};
      lPaperIdx = Math.min(Math.max(Number(listening.paperIdx) || 0, 0), DATA_BANK[activeTrack].listening.length - 1);
      wTaskIdx = Math.min(Math.max(Number(progress.writingTaskIdx) || 0, 0), DATA_BANK[activeTrack].writing.length - 1);
    }

    function stopAllActiveMediaAndTimers() {
      stopReadingTimer();
      stopSpeakingTimer();
      stopSpeakingRecording();
      sTime = 60;
      document.getElementById('speaking-timer').textContent = '01:00';
      if (lockedInterval) { clearInterval(lockedInterval); lockedInterval = null; }
      stopListeningAudio();
      clearListeningAudio();
      document.getElementById('real-exam-modal').classList.remove('visible');
      document.getElementById('locked-modal-timer').classList.remove('danger');
      document.getElementById('locked-modal-timer').classList.remove('anxiety-pulse');
      document.getElementById('locked-warning').style.display = 'none';
      document.getElementById('close-exam-btn').disabled = false;
      anxietyMode = false;
      document.getElementById('anxiety-toggle-btn').textContent = 'Anxiety Simulator: OFF';
      stopWorkspaceClock();
    }

    function switchTrack(track) {
      if (track !== 'academic' && track !== 'general') return;
      if (track === activeTrack) return;
      persistCurrentTrackProgress();
      stopAllActiveMediaAndTimers();
      activeTrack = track;
      activeSkillTest = null;
      activeSkillContent = null;
      document.body.setAttribute('data-track', track);
      document.querySelectorAll('.track-btn').forEach(button => button.classList.toggle('active', button.dataset.trackChoice === track));

      const isAcad = track === 'academic';
      document.getElementById('track-banner').textContent = isAcad
        ? 'Active Track: IELTS Academic — Separate Papers, Band Conversion & Saved Progress'
        : 'Active Track: IELTS General Training — Separate Papers, Band Conversion & Saved Progress';
      document.getElementById('hero-title').textContent = isAcad
        ? 'IELTS Academic Full Exam Simulator'
        : 'IELTS General Training Full Exam Simulator';
      document.getElementById('hero-desc').textContent = isAcad
        ? 'Complete Academic Reading, Listening, Writing, and Speaking practice with separate band conversion, examiner diagnostics, and track-specific progress.'
        : 'Complete General Training Reading, Listening, Writing, and Speaking practice with separate band conversion, examiner diagnostics, and track-specific progress.';
      restoreTrackProgress();
      renderReadingState();
      initListening();
      initWriting();
      const writingDrafts = appState[activeTrack].progress.writingDrafts || {};
      document.getElementById('writing-input').value = writingDrafts[`${getCurrentSkillTestId('writing')}:${wTaskIdx}`] || writingDrafts[wTaskIdx] || '';
      updateWritingWordCount();
      const speakingDrafts = appState[activeTrack].progress.speakingDrafts || {};
      document.getElementById('speaking-input').value = speakingDrafts[getCurrentSkillTestId('speaking')] || appState[activeTrack].progress.speaking || '';
      document.getElementById('pronunciation-rating').value = appState[activeTrack].progress.pronunciation || '6';
      initSpeaking();
      renderDashboardStats();
      renderHistory();
      renderReadingConversionTable();
      if (activeSkill) {
        skillFlowState[activeSkill] = { phase: 'tests', testIndex: 0, mode: '', search: '', page: 0 };
        delete document.body.dataset.mode;
        renderSkillFlow(activeSkill);
      }
      saveAppState();
    }

    /* READING */
    function initReadingSelect() {
      const sel = document.getElementById('reading-paper-select');
      const tests = getSkillTests('reading');
      sel.innerHTML = tests.map((test, i) => `<option value="${i}">${escapeHTML(test.title)}</option>`).join('');
      const currentIndex = activeSkill === 'reading' ? skillFlowState.reading.testIndex : rPaperIdx;
      sel.value = String(Math.min(Math.max(currentIndex, 0), tests.length - 1));
    }
    function changeReadingPaper(idx) {
      if (activeSkill !== 'reading') return;
      const testIndex = Math.min(Math.max(parseInt(idx, 10) || 0, 0), getSkillTests('reading').length - 1);
      const test = getSkillTests('reading')[testIndex];
      if (!test) return;
      stopReadingTimer();
      skillFlowState.reading.testIndex = testIndex;
      skillFlowState.reading.phase = 'workspace';
      activeSkillTest = test;
      activeSkillContent = getSkillTestContent('reading', test);
      rPaperIdx = test.source === 'existing' ? test.baseIndex : testIndex;
      resetReading();
      renderSkillFlow('reading');
    }
    function getReadingPaper() {
      if (activeSkill === 'reading' && activeSkillContent) return activeSkillContent;
      return DATA_BANK[activeTrack].reading[rPaperIdx] || DATA_BANK[activeTrack].reading[0];
    }

    function resetReading() {
      stopReadingTimer();
      rTime = 3600; rAnswers = {}; rFlags = {}; rHighlights = {}; rSubmitted = false; rResult = null; rPassageIdx = 0;
      rNotes = {};
      document.getElementById('reading-warning').classList.remove('visible');
      document.getElementById('reading-timer').classList.remove('danger');
      document.getElementById('reading-report').classList.remove('visible');
      initReadingSelect();
      document.getElementById('reading-timer-btn').textContent = 'Start Timer';
      updateReadingTimerUI();
      renderReadingTabs();
      renderReadingPassage();
      renderReadingQuestions();
      renderReadingNotes();
      renderReadingPalette();
      persistCurrentTrackProgress();
    }

    function renderReadingState() {
      initReadingSelect();
      document.getElementById('reading-paper-select').value = String(rPaperIdx);
      updateReadingTimerUI();
      document.getElementById('reading-warning').classList.toggle('visible', rTime <= 300 && rTime > 0 && !rSubmitted);
      document.getElementById('reading-timer').classList.toggle('danger', rTime <= 300 && rTime > 0 && !rSubmitted);
      document.getElementById('reading-report').classList.toggle('visible', !!rResult);
      document.getElementById('reading-timer-btn').textContent = rSubmitted ? 'Submitted' : 'Start Timer';
      renderReadingTabs();
      renderReadingPassage();
      renderReadingQuestions();
      renderReadingNotes();
      renderReadingPalette();
      if (rResult) renderReadingResult(rResult);
    }

    function renderReadingTabs() {
      const p = getReadingPaper();
      document.getElementById('reading-tabs').innerHTML = p.passages.map((ps, i) =>
        `<button type="button" class="tab-btn ${i === rPassageIdx ? 'active' : ''}" onclick="switchReadingPassage(${i})">${ps.title.split(':')[0]}</button>`
      ).join('');
    }
    function savePassageHL() {
      const box = document.getElementById('reading-passage-box');
      const key = `${getReadingPaper().id}-p${rPassageIdx}`;
      if (box && box.innerHTML.includes('user-hl')) rHighlights[key] = box.innerHTML;
      else delete rHighlights[key];
      persistCurrentTrackProgress();
    }
    function switchReadingPassage(i) {
      savePassageHL();
      rPassageIdx = i;
      renderReadingTabs();
      renderReadingPassage();
      renderReadingQuestions();
      renderReadingNotes();
      persistCurrentTrackProgress();
    }
    function renderReadingPassage() {
      const paper = getReadingPaper();
      const ps = paper.passages[rPassageIdx];
      const key = `${paper.id}-p${rPassageIdx}`;
      const box = document.getElementById('reading-passage-box');
      if (rHighlights[key]) { box.innerHTML = rHighlights[key]; return; }
      box.innerHTML = `<h3>${ps.title}</h3><div class="passage-meta">${ps.meta}</div>` +
        ps.paragraphs.map(pa => `<div class="para-row"><div class="para-label">${pa.label}</div><div>${pa.text}</div></div>`).join('');
    }
    function clearReadingHighlights() {
      delete rHighlights[`${getReadingPaper().id}-p${rPassageIdx}`];
      renderReadingPassage();
      persistCurrentTrackProgress();
    }

    function currentPassageKey() {
      return `${getReadingPaper().id}-p${rPassageIdx}`;
    }

    function renderReadingNotes() {
      const notes = rNotes[currentPassageKey()] || [];
      document.getElementById('reading-notes').innerHTML = notes.map(note =>
        `<div class="note-card"><div class="q-top"><strong>Passage note</strong><button type="button" class="btn btn-sm" aria-label="Delete passage note" onclick="removePassageNote('${escapeHTML(note.id)}')">Delete</button></div><textarea aria-label="Passage sticky note" oninput="updatePassageNote('${escapeHTML(note.id)}', this.value)">${escapeHTML(note.text)}</textarea></div>`
      ).join('');
    }

    function addPassageNote() {
      const key = currentPassageKey();
      rNotes[key] = rNotes[key] || [];
      rNotes[key].push({ id: `${Date.now()}-${Math.floor(Math.random() * 1000000)}`, text: '' });
      renderReadingNotes();
      persistCurrentTrackProgress();
      const notes = document.querySelectorAll('#reading-notes textarea');
      if (notes.length) notes[notes.length - 1].focus();
    }

    function updatePassageNote(id, text) {
      const note = (rNotes[currentPassageKey()] || []).find(item => item.id === id);
      if (note) note.text = text;
      persistCurrentTrackProgress();
    }

    function removePassageNote(id) {
      const key = currentPassageKey();
      rNotes[key] = (rNotes[key] || []).filter(note => note.id !== id);
      renderReadingNotes();
      persistCurrentTrackProgress();
    }

    let splitRatio = 0.525;
    let splitDragging = false;

    function applySplitRatio() {
      const workspace = document.getElementById('reading-split-workspace');
      if (window.innerWidth <= 960) {
        workspace.style.gridTemplateColumns = '';
        return;
      }
      workspace.style.gridTemplateColumns = `${splitRatio}fr 8px ${1 - splitRatio}fr`;
    }

    function initReadingSplitter() {
      const divider = document.getElementById('reading-splitter');
      const workspace = document.getElementById('reading-split-workspace');
      divider.addEventListener('pointerdown', event => {
        splitDragging = true;
        divider.setPointerCapture(event.pointerId);
      });
      divider.addEventListener('pointermove', event => {
        if (!splitDragging || window.innerWidth <= 960) return;
        const bounds = workspace.getBoundingClientRect();
        splitRatio = Math.max(0.25, Math.min(0.75, (event.clientX - bounds.left) / bounds.width));
        applySplitRatio();
      });
      divider.addEventListener('pointerup', () => { splitDragging = false; });
      divider.addEventListener('pointercancel', () => { splitDragging = false; });
      divider.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        splitRatio = Math.max(0.25, Math.min(0.75, splitRatio + (event.key === 'ArrowRight' ? 0.03 : -0.03)));
        applySplitRatio();
      });
      window.addEventListener('resize', applySplitRatio);
      applySplitRatio();
    }

    document.addEventListener('mouseup', () => {
      const box = document.getElementById('reading-passage-box');
      const sel = window.getSelection();
      if (!box || !sel || sel.isCollapsed) return;
      const range = sel.getRangeAt(0);
      if (!box.contains(range.commonAncestorContainer) || !sel.toString().trim()) return;
      const startPara = range.startContainer.parentElement && range.startContainer.parentElement.closest('.para-row');
      const endPara = range.endContainer.parentElement && range.endContainer.parentElement.closest('.para-row');
      if (!startPara || startPara !== endPara) {
        showAppNotice('Highlight text within a single labeled paragraph at a time.');
        return;
      }
      const mark = document.createElement('mark');
      mark.className = 'user-hl';
      mark.title = 'Click to remove';
      mark.appendChild(range.extractContents());
      range.insertNode(mark);
      sel.removeAllRanges();
      savePassageHL();
    });
    document.addEventListener('click', (e) => {
      if (e.target && e.target.classList && e.target.classList.contains('user-hl')) {
        const p = e.target.parentNode;
        while (e.target.firstChild) p.insertBefore(e.target.firstChild, e.target);
        p.removeChild(e.target); p.normalize();
        savePassageHL();
      }
    });

    function normalizeAnswer(value) {
      return String(value || '').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
    }

    function escapeHTML(value) {
      return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      })[character]);
    }

    const DISPLAY_PREFERENCES_KEY = 'engkitob_display_preferences';
    const UI_TRANSLATIONS = {
      en: {
        trackAcademic: 'Academic (Blue)', trackGeneral: 'General Training (Green)',
        navHome: 'Home', navReading: 'Reading', navListening: 'Listening', navWriting: 'Writing',
        navSpeaking: 'Speaking', navHistory: 'History', languageLabel: 'Language', fontLabel: 'Font',
        themeLabel: 'Theme', printReport: 'Print Score Report', lockedExam: 'Locked Exam Mode',
        trendTitle: 'Band Score Trend', dailyGoal: 'Daily Study Goal', readingTitle: '1. IELTS Reading Studio',
        addStickyNote: '+ Sticky Note', listeningTitle: '2. IELTS Listening Lab (4 Sections · 4 Accents)',
        loadMP3: 'Load Local MP3', writingTitle: '3. IELTS Writing Examiner (Task 1 & 2)',
        showModel: 'Show Band 9 Model Answer', checkWriting: 'Check My Writing',
        speakingTitle: '4. IELTS Speaking Studio (Parts 1–3)', prepTimer: '1-Min Prep',
        speakTimer: '2-Min Speak', evaluateResponse: 'Evaluate Response'
      },
      ru: {
        trackAcademic: 'Академический (синий)', trackGeneral: 'Общий модуль (зелёный)',
        navHome: 'Главная', navReading: 'Чтение', navListening: 'Аудирование', navWriting: 'Письмо',
        navSpeaking: 'Говорение', navHistory: 'История', languageLabel: 'Язык', fontLabel: 'Шрифт',
        themeLabel: 'Тема', printReport: 'Печать отчёта', lockedExam: 'Режим экзамена',
        trendTitle: 'Динамика баллов', dailyGoal: 'Дневная цель', readingTitle: '1. Практика IELTS Reading',
        addStickyNote: '+ Заметка', listeningTitle: '2. Практика IELTS Listening (4 части · 4 акцента)',
        loadMP3: 'Загрузить аудио', writingTitle: '3. Проверка IELTS Writing (задания 1 и 2)',
        showModel: 'Показать образец Band 9', checkWriting: 'Проверить письмо',
        speakingTitle: '4. Практика IELTS Speaking (части 1–3)', prepTimer: 'Подготовка 1 мин',
        speakTimer: 'Ответ 2 мин', evaluateResponse: 'Оценить ответ'
      },
      tj: {
        trackAcademic: 'Академӣ (кабуд)', trackGeneral: 'Омӯзиши умумӣ (сабз)',
        navHome: 'Асосӣ', navReading: 'Хониш', navListening: 'Шунавоӣ', navWriting: 'Навиштан',
        navSpeaking: 'Гуфтугӯ', navHistory: 'Таърих', languageLabel: 'Забон', fontLabel: 'Ҳуруф',
        themeLabel: 'Намуд', printReport: 'Чопи натиҷа', lockedExam: 'Ҳолати имтиҳон',
        trendTitle: 'Тағйири холҳо', dailyGoal: 'Ҳадафи ҳаррӯза', readingTitle: '1. Машқи IELTS Reading',
        addStickyNote: '+ Ёддошт', listeningTitle: '2. Машқи IELTS Listening (4 бахш · 4 лаҳҷа)',
        loadMP3: 'Бор кардани аудио', writingTitle: '3. Санҷиши IELTS Writing (супоришҳои 1 ва 2)',
        showModel: 'Намоиши намунаи Band 9', checkWriting: 'Санҷидани навишта',
        speakingTitle: '4. Машқи IELTS Speaking (қисмҳои 1–3)', prepTimer: 'Омодагӣ 1 дақ.',
        speakTimer: 'Ҷавоб 2 дақ.', evaluateResponse: 'Арзёбии ҷавоб'
      },
      uz: {
        trackAcademic: 'Akademik (ko‘k)', trackGeneral: 'Umumiy ta’lim (yashil)',
        navHome: 'Bosh sahifa', navReading: 'O‘qish', navListening: 'Tinglash', navWriting: 'Yozish',
        navSpeaking: 'Gapirish', navHistory: 'Tarix', languageLabel: 'Til', fontLabel: 'Shrift',
        themeLabel: 'Mavzu', printReport: 'Natijani chop etish', lockedExam: 'Imtihon rejimi',
        trendTitle: 'Ballar dinamikasi', dailyGoal: 'Kunlik maqsad', readingTitle: '1. IELTS Reading mashqi',
        addStickyNote: '+ Eslatma', listeningTitle: '2. IELTS Listening mashqi (4 bo‘lim · 4 aksent)',
        loadMP3: 'Audio fayl yuklash', writingTitle: '3. IELTS Writing tekshiruvi (1- va 2-topshiriq)',
        showModel: 'Band 9 namunaviy javobini ko‘rsatish', checkWriting: 'Yozuvni tekshirish',
        speakingTitle: '4. IELTS Speaking mashqi (1–3-qismlar)', prepTimer: '1 daqiqa tayyorgarlik',
        speakTimer: '2 daqiqa gapirish', evaluateResponse: 'Javobni baholash'
      }
    };
    let displayPreferences = { language: 'en', fontSize: 'md', theme: 'standard' };

    function saveDisplayPreferences() {
      try {
        localStorage.setItem(DISPLAY_PREFERENCES_KEY, JSON.stringify(displayPreferences));
      } catch (error) {
        showAppNotice('Display preferences could not be saved in this browser.');
      }
    }

    function setUILanguage(language) {
      if (!Object.prototype.hasOwnProperty.call(UI_TRANSLATIONS, language)) return;
      displayPreferences.language = language;
      const translations = UI_TRANSLATIONS[language];
      document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[key]) element.textContent = translations[key];
      });
      document.documentElement.lang = language === 'tj' ? 'tg' : language;
      document.getElementById('ui-language').value = language;
      saveDisplayPreferences();
    }

    function setFontSize(size) {
      if (!['sm', 'md', 'lg', 'xl'].includes(size)) return;
      displayPreferences.fontSize = size;
      document.documentElement.dataset.fontSize = size;
      document.getElementById('font-size').value = size;
      saveDisplayPreferences();
    }

    function setTheme(theme) {
      if (!['standard', 'dark', 'contrast'].includes(theme)) return;
      displayPreferences.theme = theme;
      document.body.dataset.theme = theme;
      document.getElementById('theme-select').value = theme;
      saveDisplayPreferences();
    }

    function loadDisplayPreferences() {
      try {
        const saved = JSON.parse(localStorage.getItem(DISPLAY_PREFERENCES_KEY) || '{}');
        if (saved && typeof saved === 'object') {
          if (Object.prototype.hasOwnProperty.call(UI_TRANSLATIONS, saved.language)) displayPreferences.language = saved.language;
          if (['sm', 'md', 'lg', 'xl'].includes(saved.fontSize)) displayPreferences.fontSize = saved.fontSize;
          if (['standard', 'dark', 'contrast'].includes(saved.theme)) displayPreferences.theme = saved.theme;
        }
      } catch (error) {
        showAppNotice('Saved display preferences could not be read; default settings are active.');
      }
      setFontSize(displayPreferences.fontSize);
      setTheme(displayPreferences.theme);
      setUILanguage(displayPreferences.language);
    }

    function renderReadingQuestions() {
      const ps = getReadingPaper().passages[rPassageIdx];
      let lastType = '';
      document.getElementById('reading-questions-box').innerHTML = ps.questions.map(q => {
        const hdr = q.type !== lastType ? (lastType = q.type, `<div class="q-group-header"><strong>${q.type}</strong></div>`) : '';
        const ua = rAnswers[q.num] || '';
        const fl = !!rFlags[q.num];
        const ok = ua && normalizeAnswer(ua) === normalizeAnswer(q.answer);
        let cls = 'q-card';
        if (rSubmitted) cls += ok ? ' review-correct' : ' review-wrong';
        else if (fl) cls += ' flagged';

        const inp = q.inputType === 'text'
          ? `<input type="text" class="text-answer" value="${escapeHTML(ua)}" ${rSubmitted ? 'disabled' : ''} placeholder="Type your answer" oninput="setReadingAns(${q.num}, this.value)" />`
          : `<div class="options-list">${q.options.map(o => {
              const v = o.includes('. ') ? o.split('.')[0] : o;
              return `<label class="opt-label"><input type="radio" name="rq${q.num}" value="${v}" ${ua === v ? 'checked' : ''} ${rSubmitted ? 'disabled' : ''} onchange="setReadingAns(${q.num}, '${v}')" /><span>${o}</span></label>`;
            }).join('')}</div>`;

        const fb = rSubmitted ? `<div class="q-feedback"><strong style="color:${ok ? 'var(--green)' : 'var(--red)'}">${!ua ? 'SKIPPED' : ok ? 'CORRECT' : 'WRONG'}</strong> · Yours: <strong>${escapeHTML(ua || '—')}</strong> · Key: <strong>${escapeHTML(q.answer)}</strong><br/><span style="color:var(--muted)">${escapeHTML(q.exp)}</span></div>` : '';
        return `${hdr}<div class="${cls}" id="rq-card-${q.num}"><div class="q-top"><div><span class="q-num">${q.num}</span><span class="q-type-tag">${q.type}</span></div><button type="button" class="flag-btn ${fl ? 'active' : ''}" ${rSubmitted ? 'disabled' : ''} onclick="toggleReadingFlag(${q.num})">${fl ? 'Flagged' : 'Flag'}</button></div><div class="q-text">${q.text}</div>${inp}${fb}</div>`;
      }).join('');
    }
    function setReadingAns(num, val) {
      if (rSubmitted) return;
      const t = val.trim();
      if (t) rAnswers[num] = t; else delete rAnswers[num];
      renderReadingPalette();
      persistCurrentTrackProgress();
    }
    function toggleReadingFlag(num) {
      if (rSubmitted) return;
      rFlags[num] = !rFlags[num];
      renderReadingQuestions();
      renderReadingPalette();
      persistCurrentTrackProgress();
    }
    function renderReadingPalette() {
      const allQs = getReadingPaper().passages.flatMap(p => p.questions);
      let ans = 0, fl = 0;
      document.getElementById('reading-palette').innerHTML = allQs.map(q => {
        const ua = rAnswers[q.num] || '';
        const isFl = !!rFlags[q.num];
        if (ua) ans++; if (isFl) fl++;
        let cls = 'pal-btn';
        if (rSubmitted) cls += !ua ? ' skipped' : (normalizeAnswer(ua) === normalizeAnswer(q.answer) ? ' correct' : ' wrong');
        else if (isFl) cls += ' flagged';
        else if (ua) cls += ' answered';
        return `<button type="button" class="${cls}" onclick="jumpReadingQ(${q.num})">${q.num}</button>`;
      }).join('');
      document.getElementById('reading-palette-status').textContent = `${ans} / 40 Answered · ${fl} Flagged`;
    }
    function jumpReadingQ(num) {
      const idx = getReadingPaper().passages.findIndex(p => p.questions.some(q => q.num === num));
      if (idx !== -1 && idx !== rPassageIdx) switchReadingPassage(idx);
      setTimeout(() => { const el = document.getElementById(`rq-card-${num}`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    }
    function fmtTime(s) { return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
    function updateReadingTimerUI() {
      const el = document.getElementById('reading-timer');
      el.textContent = fmtTime(rTime);
      if (rTime <= 300 && rTime > 0 && !rSubmitted) {
        el.classList.add('danger');
        document.getElementById('reading-warning').classList.add('visible');
      } else {
        el.classList.remove('danger');
        document.getElementById('reading-warning').classList.remove('visible');
      }
    }
    function toggleReadingTimer() {
      if (rSubmitted || document.body.dataset.mode === 'simple') return;
      if (rInterval) { stopReadingTimer(); }
      else {
        document.getElementById('reading-timer-btn').textContent = 'Pause';
        rInterval = setInterval(() => {
          rTime--; updateReadingTimerUI();
          persistCurrentTrackProgress();
          if (rTime <= 0) { stopReadingTimer(); submitReading(true); }
        }, 1000);
      }
    }
    function stopReadingTimer() {
      if (rInterval) { clearInterval(rInterval); rInterval = null; }
      const button = document.getElementById('reading-timer-btn');
      if (button) button.textContent = rSubmitted ? 'Submitted' : 'Start Timer';
    }
    function submitReading(auto) {
      if (rSubmitted) return;
      stopReadingTimer(); rSubmitted = true;
      const allQs = getReadingPaper().passages.flatMap(p => p.questions);
      let correct = 0, wrong = 0, skipped = 0;
      const missed = {};
      allQs.forEach(q => {
        const ua = rAnswers[q.num] || '';
        if (!ua) { skipped++; missed[q.type] = (missed[q.type] || 0) + 1; }
        else if (normalizeAnswer(ua) === normalizeAnswer(q.answer)) correct++;
        else { wrong++; missed[q.type] = (missed[q.type] || 0) + 1; }
      });
      const band = getReadingBand(correct, activeTrack);
      const td = appState[activeTrack];
      let topWeak = 'None', mx = 0;
      Object.entries(missed).forEach(([k, v]) => {
        td.mistakeDNA[k] = (td.mistakeDNA[k] || 0) + v;
        if (v > mx) { mx = v; topWeak = k; }
      });
      td.history.unshift({ date: new Date().toLocaleDateString(), module: `Reading · ${getCurrentSkillTestTitle('reading')}`, detail: `${correct}/40`, band: band.toFixed(1), note: `${getCurrentSkillTestId('reading')} · ${auto ? 'Auto-submitted · ' : ''}${topWeak}` });
      recordDailyStudy('Reading');
      rResult = { correct, wrong, skipped, band, missed, auto };
      rSubmitted = true;
      document.getElementById('reading-timer-btn').textContent = 'Submitted';
      saveAppState();

      document.getElementById('reading-warning').classList.remove('visible');
      document.getElementById('reading-timer').classList.remove('danger');
      renderReadingResult(rResult);
      document.getElementById('reading-report').classList.add('visible');
      persistCurrentTrackProgress();
      renderReadingQuestions(); renderReadingPalette(); renderDashboardStats(); renderHistory();
    }

    function renderReadingResult(result) {
      const { correct, wrong, skipped, band, missed } = result;
      document.getElementById('reading-report-summary').innerHTML = `
        <div class="stat-card"><div class="stat-val">${band.toFixed(1)}</div><div class="stat-label">Band Score</div></div>
        <div class="stat-card"><div class="stat-val">${correct}/40</div><div class="stat-label">Correct</div></div>
        <div class="stat-card"><div class="stat-val" style="color:var(--red)">${wrong} / ${skipped}</div><div class="stat-label">Wrong / Skipped</div></div>
      `;
      document.getElementById('reading-dna-grid').innerHTML = Object.entries(missed).map(([t, c]) =>
        `<div class="dna-card"><strong>${t}</strong>: <span style="color:var(--crimson);font-weight:700">${c} missed</span><div class="bar-bg"><div class="bar-fill" style="width:${Math.min(100, c*12)}%"></div></div></div>`
      ).join('') || `<div class="dna-card" style="color:var(--green);font-weight:700">Zero mistakes!</div>`;
    }

    /* LISTENING */
    function initListening() {
      const sel = document.getElementById('listening-paper-select');
      const list = getSkillTests('listening');
      sel.innerHTML = list.map((item, i) => `<option value="${i}">${escapeHTML(item.title)}</option>`).join('');
      sel.value = String(lPaperIdx);
      const item = getListeningTest();
      document.getElementById('listening-transcript').innerHTML = `<strong>Complete four-section transcript:</strong><p style="margin-top:6px;white-space:pre-line">${escapeHTML(item.transcript)}</p>`;
      const savedAnswers = (((appState[activeTrack].progress || {}).listening || {}).answersByPaper || {})[getCurrentSkillTestId('listening')] || [];
      document.getElementById('listening-questions').innerHTML = item.questions.map((q, index) => {
        const section = Math.floor(index / 5) + 1;
        const heading = index % 5 === 0 ? `<h3 class="q-group-header">Section ${section}</h3>` : '';
        return `${heading}<div class="q-card"><div class="q-text"><span class="q-num">${q.num}</span>${escapeHTML(q.text)}</div><input type="text" class="text-answer" id="lq-${q.num}" value="${escapeHTML(savedAnswers[index] || '')}" placeholder="Type your answer" oninput="persistCurrentTrackProgress()" /></div>`;
      }).join('');
      document.getElementById('listening-report').classList.remove('visible');
      const sectionCount = Math.min(4, Math.max(1, Math.ceil(item.questions.length / 5)));
      document.getElementById('listening-status').textContent = `Ready · ${sectionCount} sections · ${item.questions.length} questions`;
    }
    function changeListeningPaper(i) {
      if (activeSkill !== 'listening') return;
      persistCurrentTrackProgress();
      const testIndex = Math.min(Math.max(parseInt(i, 10) || 0, 0), getSkillTests('listening').length - 1);
      const test = getSkillTests('listening')[testIndex];
      if (!test) return;
      skillFlowState.listening.testIndex = testIndex;
      skillFlowState.listening.phase = 'workspace';
      activeSkillTest = test;
      activeSkillContent = getSkillTestContent('listening', test);
      lPaperIdx = test.source === 'existing' ? test.baseIndex : testIndex;
      stopListeningAudio();
      initListening();
      renderSkillFlow('listening');
    }
    function toggleTranscript() { document.getElementById('listening-transcript').classList.toggle('visible'); }
    function playListeningAudio() {
      stopListeningAudio();
      const item = getListeningTest();
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        document.getElementById('listening-status').textContent = 'Speech playback is unavailable in this browser.';
        return;
      }
      const u = new SpeechSynthesisUtterance(item.transcript);
      u.lang = document.getElementById('accent-select').value;
      u.rate = 0.95;
      u.onend = () => { document.getElementById('listening-status').textContent = 'Playback finished.'; };
      u.onerror = event => {
        document.getElementById('listening-status').textContent = `Audio playback failed: ${event.error || 'speech synthesis error'}.`;
      };
      document.getElementById('listening-status').textContent = `Playing (${u.lang})`;
      window.speechSynthesis.speak(u);
    }
    function stopListeningAudio() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const player = document.getElementById('local-audio-player');
      if (player && !player.paused) { player.pause(); player.currentTime = 0; }
      const status = document.getElementById('listening-status');
      if (status) status.textContent = 'Playback stopped.';
    }

    function loadListeningAudio(file) {
      if (!file) return;
      if (!file.type || !file.type.startsWith('audio/')) {
        showAppNotice('Choose a supported audio file. The file input accepts audio formats only.');
        document.getElementById('local-audio-file').value = '';
        return;
      }
      stopListeningAudio();
      if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
      localAudioUrl = URL.createObjectURL(file);
      const player = document.getElementById('local-audio-player');
      player.src = localAudioUrl;
      player.hidden = false;
      player.load();
      document.getElementById('listening-status').textContent = `Local audio ready: ${file.name}`;
    }

    function clearListeningAudio() {
      stopListeningAudio();
      const player = document.getElementById('local-audio-player');
      if (player) {
        player.removeAttribute('src');
        player.hidden = true;
        player.load();
      }
      if (localAudioUrl) {
        URL.revokeObjectURL(localAudioUrl);
        localAudioUrl = null;
      }
      const input = document.getElementById('local-audio-file');
      if (input) input.value = '';
    }
    function checkListening() {
      const item = getListeningTest();
      let c = 0;
      const rows = item.questions.map(q => {
        const val = (document.getElementById(`lq-${q.num}`).value || '').trim();
        const ok = normalizeAnswer(val) === normalizeAnswer(q.answer);
        if (ok) c++;
        return `<div style="margin-bottom:6px"><strong style="color:${ok ? 'var(--green)' : 'var(--red)'}">Q${q.num}: ${ok ? 'CORRECT' : 'REVIEW'}</strong> (Yours: ${escapeHTML(val || '—')} · Key: ${escapeHTML(q.answer)}) — ${escapeHTML(q.exp)}</div>`;
      }).join('');
      const rawEquivalent = Math.round(c / item.questions.length * 40);
      const estBand = getReadingBand(rawEquivalent, activeTrack).toFixed(1);
      appState[activeTrack].history.unshift({ date: new Date().toLocaleDateString(), module: `Listening · ${getCurrentSkillTestTitle('listening')}`, detail: `${c}/${item.questions.length}`, band: estBand, note: getCurrentSkillTestId('listening') });
      appState[activeTrack].mistakeDNA['Listening detail'] =
        (appState[activeTrack].mistakeDNA['Listening detail'] || 0) + item.questions.length - c;
      recordDailyStudy('Listening');
      persistCurrentTrackProgress(); renderDashboardStats(); renderHistory();
      const rep = document.getElementById('listening-report');
      rep.innerHTML = `<strong>Listening Score: ${c}/${item.questions.length} (Est. Band ${estBand})</strong><div style="margin-top:8px;font-size:0.84rem">${rows}</div>`;
      rep.classList.add('visible');
    }

    /* WRITING */
    function initWriting() {
      const tasks = getWritingTasks();
      document.getElementById('writing-task-tabs').innerHTML = tasks.map((t, i) =>
        `<button type="button" class="tab-btn ${i === wTaskIdx ? 'active' : ''}" onclick="switchWritingTask(${i})">${t.label}</button>`
      ).join('');
      const cur = tasks[wTaskIdx] || tasks[0];
      const generatedReport = activeSkillTest && activeSkillTest.source === 'generated' && activeTrack === 'academic' && wTaskIdx === 0;
      const academicReport = activeTrack === 'academic' && wTaskIdx === 0 && !generatedReport;
      const generatedChart = generatedReport ? `<div class="writing-chart-wrap"><strong>${escapeHTML(cur.chart.title)}</strong><table class="conversion-table"><thead><tr><th>Measure</th><th>Value</th></tr></thead><tbody>${cur.chart.rows.map(([label, value]) => `<tr><td>${escapeHTML(label)}</td><td>${escapeHTML(String(value))}</td></tr>`).join('')}</tbody></table></div>` : '';
      const chart = academicReport ? `<div class="writing-chart-wrap">
        <strong>Renewable electricity generated, 2015 and 2025 (% of total)</strong>
        <svg class="writing-chart" viewBox="0 0 560 230" role="img" aria-label="Bar chart: renewable electricity accounted for 22 percent in 2015 and 48 percent in 2025. Solar grew fastest and coal declined.">
          <line class="gridline" x1="72" y1="25" x2="520" y2="25"></line><text x="34" y="29" font-size="12">60%</text>
          <line class="gridline" x1="72" y1="75" x2="520" y2="75"></line><text x="34" y="79" font-size="12">40%</text>
          <line class="gridline" x1="72" y1="125" x2="520" y2="125"></line><text x="34" y="129" font-size="12">20%</text>
          <line class="gridline" x1="72" y1="175" x2="520" y2="175"></line><text x="43" y="179" font-size="12">0%</text>
          <rect class="bar" x="170" y="120" width="82" height="55" rx="5"></rect><text class="bar-value" x="211" y="110" text-anchor="middle" font-size="15">22%</text>
          <rect class="bar" x="355" y="55" width="82" height="120" rx="5"></rect><text class="bar-value" x="396" y="45" text-anchor="middle" font-size="15">48%</text>
          <text x="211" y="201" text-anchor="middle" font-size="13">2015</text><text x="396" y="201" text-anchor="middle" font-size="13">2025</text>
        </svg>
        <p class="muted-copy">Solar power grew fastest; coal generation declined.</p>
      </div>` : generatedChart;
      document.getElementById('writing-prompt-box').innerHTML = `<strong>${escapeHTML(cur.label)}:</strong> ${escapeHTML(cur.prompt)}${chart}`;
      const guide = academicReport
        ? '<strong>Academic Task 1 report structure:</strong> introduce the chart, give a clear overall summary, compare the key figures, and use accurate data. Do not invent causes or values that the chart does not show.'
        : activeTrack === 'general' && wTaskIdx === 0
          ? '<strong>General Training letter structure:</strong> use an appropriate greeting and tone; state the purpose in the opening; explain the situation and relevant details; make a clear request; close politely. Match formal, semi-formal, or informal language to the recipient.'
          : `<strong>${activeTrack === 'academic' ? 'Academic' : 'General Training'} Task 2 essay structure:</strong> introduce your position, develop two focused body paragraphs with reasons and examples, use cohesive links naturally, and write a concise conclusion.`;
      document.getElementById('writing-structure-guide').innerHTML = guide;
      document.getElementById('writing-target-label').textContent = `Target: ${cur.target}+ words`;
      document.getElementById('writing-model').innerHTML = `<strong>Band 9 Model Answer:</strong><p style="margin-top:6px;white-space:pre-line">${escapeHTML(cur.model)}</p>`;
      document.getElementById('writing-model').classList.remove('visible');
      document.getElementById('writing-report').classList.remove('visible');
      document.getElementById('writing-input').value =
        ((appState[activeTrack].progress || {}).writingDrafts || {})[`${getCurrentSkillTestId('writing')}:${wTaskIdx}`] ||
        ((appState[activeTrack].progress || {}).writingDrafts || {})[wTaskIdx] || '';
      updateWritingWordCount();
    }
    function switchWritingTask(i) {
      persistCurrentTrackProgress();
      wTaskIdx = Math.min(Math.max(Number(i) || 0, 0), getWritingTasks().length - 1);
      initWriting();
    }
    function toggleWritingModel() { document.getElementById('writing-model').classList.toggle('visible'); }
    function updateWritingWordCount() {
      const text = document.getElementById('writing-input').value.trim();
      const wc = countWords(text);
      document.getElementById('writing-word-count').textContent = `${wc} words`;
      persistCurrentTrackProgress();
    }
    function countWords(text) {
      const words = String(text || '').match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
      return words ? words.length : 0;
    }
    function checkWriting() {
      const cur = getWritingTasks()[wTaskIdx] || getWritingTasks()[0];
      const text = document.getElementById('writing-input').value.trim();
      if (!text) {
        showAppNotice('Write a response before requesting an examiner evaluation.');
        document.getElementById('writing-input').focus();
        return;
      }
      const words = countWords(text);
      const paragraphs = text.split(/\n+/).filter(part => part.trim());
      const lower = text.toLocaleLowerCase();
      const devices = ['however', 'therefore', 'moreover', 'furthermore', 'although', 'whereas', 'consequently', 'overall', 'in addition', 'for example', 'in conclusion'];
      const foundLinkers = devices.filter(device => new RegExp(`\\b${device.replace(/\s+/g, '\\s+')}\\b`, 'i').test(text));
      const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim());
      const uniqueRatio = new Set((text.toLocaleLowerCase().match(/[\p{L}]+/gu) || [])).size / Math.max(1, words);
      const complexMarkers = ['although', 'because', 'while', 'whereas', 'which', 'that', 'if', 'unless'];
      const complexCount = complexMarkers.filter(marker => new RegExp(`\\b${marker}\\b`, 'i').test(text)).length;
      const taskBand = words >= cur.target + 50 ? 7.5 : words >= cur.target ? 6.5 : words >= cur.target * 0.5 ? 5.0 : 4.0;
      const coherenceBand = paragraphs.length >= 4 && foundLinkers.length >= 3 ? 7.5 : paragraphs.length >= 3 && foundLinkers.length >= 1 ? 6.5 : paragraphs.length >= 2 ? 5.5 : 4.5;
      const lexicalBand = uniqueRatio >= 0.55 ? 7.5 : uniqueRatio >= 0.42 ? 6.5 : uniqueRatio >= 0.3 ? 5.5 : 4.5;
      const grammarBand = sentences.length >= 5 && complexCount >= 3 ? 7.5 : sentences.length >= 3 && complexCount >= 1 ? 6.5 : sentences.length >= 2 ? 5.5 : 4.5;
      const rawOverall = (taskBand + coherenceBand + lexicalBand + grammarBand) / 4;
      const underLength = words < cur.target;
      const penaltyCap = words < cur.target * 0.5 ? 4.0 : words < cur.target ? 5.5 : 9.0;
      const band = Math.min(8.5, underLength ? Math.min(rawOverall, penaltyCap) : rawOverall).toFixed(1);
      const penaltyNote = underLength
        ? `<span style="color:var(--red);font-weight:700">Under-length penalty risk: ${words}/${cur.target} words; estimated band capped at ${penaltyCap.toFixed(1)}.</span>`
        : `<span style="color:var(--green);font-weight:700">Minimum word count met (${words} words).</span>`;
      const criteria = [
        ['Task achievement / response', taskBand, words >= cur.target ? 'The minimum length is met; check that every prompt point is directly addressed.' : 'The response is below the required length, limiting development.'],
        ['Coherence and cohesion', coherenceBand, `${paragraphs.length} paragraphs and ${foundLinkers.length} distinct cohesive devices detected.`],
        ['Lexical resource', lexicalBand, `Approximate lexical variety: ${(uniqueRatio * 100).toFixed(0)}% different words.`],
        ['Grammar range and accuracy', grammarBand, `${sentences.length} sentence units and ${complexCount} types of complex-clause markers detected; accuracy is not fully measurable by this offline check.`]
      ];
      const dna = appState[activeTrack].mistakeDNA;
      if (underLength) dna['Writing: Under length'] = (dna['Writing: Under length'] || 0) + 1;
      if (paragraphs.length < 3) dna['Writing: Structure'] = (dna['Writing: Structure'] || 0) + 1;
      if (foundLinkers.length < 2) dna['Writing: Cohesion'] = (dna['Writing: Cohesion'] || 0) + 1;
      if (grammarBand < 6) dna['Writing: Grammar range'] = (dna['Writing: Grammar range'] || 0) + 1;

      appState[activeTrack].history.unshift({ date: new Date().toLocaleDateString(), module: `Writing ${cur.label}`, detail: `${words} words`, band, note: `${getCurrentSkillTestTitle('writing')} · ${foundLinkers.length} cohesive devices` });
      recordDailyStudy('Writing');
      saveAppState(); renderDashboardStats(); renderHistory();

      const rep = document.getElementById('writing-report');
      rep.innerHTML = `<strong>Estimated Writing Band: ${band}</strong><div style="margin-top:8px;font-size:0.86rem">
        <div>${penaltyNote}</div>
        <p style="margin:8px 0"><strong>Offline examiner estimate:</strong> This transparent rubric checks visible structure and language signals; it is not an official IELTS score and cannot judge meaning as a human examiner can.</p>
        ${criteria.map(([name, score, note]) => `<div style="margin:5px 0"><strong>${escapeHTML(name)} — ${score.toFixed(1)}:</strong> ${escapeHTML(note)}</div>`).join('')}
        <div><strong>Paragraphs:</strong> ${paragraphs.length} · <strong>Cohesive devices:</strong> ${foundLinkers.length ? escapeHTML(foundLinkers.join(', ')) : 'None detected'}</div>
      </div>`;
      rep.classList.add('visible');
    }

    /* SPEAKING */
    function initSpeaking() {
      const parts = getSpeakingTest().parts;
      document.getElementById('speaking-prompt-box').innerHTML =
        `<strong>${activeTrack === 'academic' ? 'Academic' : 'General Training'} Speaking Topics</strong>` +
        parts.map(part => `<div class="speaking-part"><strong>${escapeHTML(part.title)}</strong><ul>${part.questions.map(question => `<li>${escapeHTML(question)}</li>`).join('')}</ul></div>`).join('');
      const savedProgress = appState[activeTrack].progress || {};
      const savedDraft = (savedProgress.speakingDrafts || {})[getCurrentSkillTestId('speaking')];
      document.getElementById('speaking-input').value = savedDraft || (activeSkillTest && activeSkillTest.source === 'generated' ? '' : savedProgress.speaking || '');
      speakingResponseSource = (savedProgress.speakingSources || {})[getCurrentSkillTestId('speaking')] || 'typed';
      document.getElementById('speaking-report').classList.remove('visible');
      updateSpeakingMicrophoneStatus();
      updateSpeakingRecordingClock();
    }
    function startSpeakingTimer(sec, label) {
      if (sInterval) clearInterval(sInterval);
      sTime = sec;
      const timer = document.getElementById('speaking-timer');
      timer.textContent = `${label}: ${fmtTime(sTime)}`;
      document.getElementById('speaking-prep-time').textContent = `${label} ${fmtTime(sTime)}`;
      sInterval = setInterval(() => {
        sTime--;
        timer.textContent = `${label}: ${fmtTime(Math.max(0, sTime))}`;
        document.getElementById('speaking-prep-time').textContent = `${label} ${fmtTime(Math.max(0, sTime))}`;
        if (sTime <= 0) stopSpeakingTimer();
      }, 1000);
    }
    function stopSpeakingTimer() {
      if (sInterval) { clearInterval(sInterval); sInterval = null; }
      const remaining = fmtTime(Math.max(0, sTime));
      document.getElementById('speaking-timer').textContent = `Stopped · ${remaining}`;
      document.getElementById('speaking-prep-time').textContent = `Timer stopped ${remaining}`;
    }

    function updateSpeakingMicrophoneStatus(message) {
      const status = document.getElementById('speaking-capture-status');
      if (!status) return;
      if (message) {
        status.textContent = message;
        return;
      }
      const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
      const canTranscribe = typeof window.SpeechRecognition === 'function' || typeof window.webkitSpeechRecognition === 'function';
      if (!canRecord && !canTranscribe) status.textContent = 'Microphone recording and live speech recognition are unavailable in this browser. You can still type or edit a response above.';
      else if (!canRecord) status.textContent = 'Audio recording is unavailable here. Live speech-to-text may still work; typed transcript evaluation remains available.';
      else if (!canTranscribe) status.textContent = 'Recording is available. This browser does not support live speech-to-text, so you can type or edit the transcript manually.';
      else status.textContent = 'Ready. Recording and speech recognition start only after you choose a control and grant browser permission.';
    }

    function updateSpeakingRecordingClock() {
      const clock = document.getElementById('speaking-recording-time');
      if (!clock) return;
      const elapsed = speakingRecordingStartedAt ? Math.floor((Date.now() - speakingRecordingStartedAt) / 1000) : 0;
      clock.textContent = `Recording ${fmtTime(elapsed)}`;
    }

    function updateSpeakingManualEdit() {
      if (speakingRecognition) {
        speakingTranscriptBase = document.getElementById('speaking-input').value.trim();
        speakingFinalTranscript = '';
        speakingResponseSource = 'typed and live-transcribed';
      } else {
        speakingResponseSource = 'typed or edited';
      }
    }

    function startSpeakingTranscription() {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) {
        updateSpeakingMicrophoneStatus('Live speech-to-text is not supported in this browser. You can continue recording and type or edit the transcript manually.');
        return false;
      }
      if (speakingRecognition) return true;
      try {
        const recognition = new Recognition();
        recognition.lang = 'en-US';
        recognition.continuous = true;
        recognition.interimResults = true;
        speakingTranscriptBase = document.getElementById('speaking-input').value.trim();
        speakingFinalTranscript = '';
        speakingResponseSource = 'live speech-to-text';
        speakingRecognition = recognition;
        recognition.onresult = event => {
          const results = Array.from(event.results);
          speakingFinalTranscript = results.filter(result => result.isFinal).map(result => result[0].transcript.trim()).filter(Boolean).join(' ');
          const interim = results.filter(result => !result.isFinal).map(result => result[0].transcript.trim()).filter(Boolean).join(' ');
          const transcript = [speakingTranscriptBase, speakingFinalTranscript].filter(Boolean).join(' ').trim();
          document.getElementById('speaking-input').value = transcript;
          if (speakingFinalTranscript) speakingResponseSource = 'speech-recognized';
          updateSpeakingMicrophoneStatus(interim ? `Listening… ${interim}` : 'Speech-to-text is listening. Recognized words are being added to your editable transcript.');
          if (transcript) persistCurrentTrackProgress();
        };
        recognition.onerror = event => {
          const reason = event.error === 'not-allowed' || event.error === 'service-not-allowed'
            ? 'The browser blocked speech recognition permission. You can type or edit the transcript manually.'
            : `Speech recognition stopped (${event.error || 'recognition error'}). Your recording and editable transcript are still available.`;
          speakingRecognition = null;
          updateSpeakingMicrophoneStatus(reason);
        };
        recognition.onend = () => {
          if (speakingRecognition === recognition) {
            speakingRecognition = null;
            updateSpeakingMicrophoneStatus(speakingRecorder && speakingRecorder.state === 'recording'
              ? 'Speech recognition ended; audio recording continues. You can type or edit the transcript.'
              : 'Speech recognition stopped. You can continue editing the transcript.');
          }
        };
        recognition.start();
        updateSpeakingMicrophoneStatus('Speech-to-text is listening. Speak clearly; recognized words will appear in the transcript box.');
        return true;
      } catch (error) {
        speakingRecognition = null;
        updateSpeakingMicrophoneStatus(`Speech recognition could not start: ${error.message || 'browser permission or service unavailable'}. You can type the transcript manually.`);
        return false;
      }
    }

    function stopSpeakingTranscription() {
      const recognition = speakingRecognition;
      speakingRecognition = null;
      if (recognition) {
        recognition.onend = null;
        recognition.onerror = null;
        try { recognition.stop(); } catch (error) {
          updateSpeakingMicrophoneStatus(`Speech recognition could not stop cleanly: ${error.message || 'browser service error'}.`);
        }
      }
      if (!speakingRecorder || speakingRecorder.state !== 'recording') {
        updateSpeakingMicrophoneStatus('Speech-to-text stopped. You can continue editing the transcript.');
      }
    }

    async function startSpeakingRecording() {
      if (speakingRecorder && speakingRecorder.state === 'recording') return;
      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
        updateSpeakingMicrophoneStatus('Microphone access is unavailable in this browser or page context. Type or edit your transcript instead.');
        return;
      }
      if (typeof MediaRecorder === 'undefined') {
        updateSpeakingMicrophoneStatus('This browser can request the microphone but cannot record audio. Type or edit your transcript instead.');
        return;
      }
      try {
        speakingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        speakingChunks = [];
        const player = document.getElementById('speaking-audio-player');
        player.pause();
        player.removeAttribute('src');
        player.hidden = true;
        player.load();
        if (speakingAudioUrl) {
          URL.revokeObjectURL(speakingAudioUrl);
          speakingAudioUrl = null;
        }
        speakingRecorder = new MediaRecorder(speakingStream);
        speakingRecorder.ondataavailable = event => {
          if (event.data && event.data.size > 0) speakingChunks.push(event.data);
        };
        speakingRecorder.onerror = event => {
          updateSpeakingMicrophoneStatus(`Audio recording failed: ${event.error && event.error.message ? event.error.message : 'the browser recorder reported an error'}.`);
        };
        speakingRecorder.onstop = () => {
          if (speakingChunks.length) {
            const blob = new Blob(speakingChunks, { type: speakingRecorder.mimeType || 'audio/webm' });
            speakingAudioUrl = URL.createObjectURL(blob);
            player.src = speakingAudioUrl;
            player.hidden = false;
            player.load();
          }
          if (speakingStream) speakingStream.getTracks().forEach(track => track.stop());
          speakingStream = null;
          speakingRecordingStartedAt = 0;
          if (speakingRecordingInterval) clearInterval(speakingRecordingInterval);
          speakingRecordingInterval = null;
          updateSpeakingRecordingClock();
          document.getElementById('speaking-record-btn').disabled = false;
          document.getElementById('speaking-stop-record-btn').disabled = true;
          updateSpeakingMicrophoneStatus(speakingChunks.length
            ? 'Recording saved in this page. Use the audio player to review it; edit the transcript above before evaluation.'
            : 'Recording stopped without audio data. You can type or edit the transcript manually.');
        };
        speakingRecorder.start();
        speakingRecordingStartedAt = Date.now();
        document.getElementById('speaking-record-btn').disabled = true;
        document.getElementById('speaking-stop-record-btn').disabled = false;
        updateSpeakingRecordingClock();
        speakingRecordingInterval = setInterval(updateSpeakingRecordingClock, 1000);
        if (typeof window.SpeechRecognition === 'function' || typeof window.webkitSpeechRecognition === 'function') startSpeakingTranscription();
        else updateSpeakingMicrophoneStatus('Recording is active. Live speech-to-text is unsupported here; type or edit the transcript manually.');
      } catch (error) {
        if (speakingStream) speakingStream.getTracks().forEach(track => track.stop());
        speakingStream = null;
        speakingRecorder = null;
        const reason = error.name === 'NotAllowedError' || error.name === 'SecurityError'
          ? 'The browser denied microphone permission. Allow microphone access in browser settings or type your transcript manually.'
          : error.name === 'NotFoundError'
            ? 'No microphone was found. Connect a microphone or type your transcript manually.'
            : `Microphone recording could not start: ${error.message || 'device unavailable'}. You can type your transcript manually.`;
        updateSpeakingMicrophoneStatus(reason);
      }
    }

    function stopSpeakingRecording() {
      stopSpeakingTranscription();
      if (speakingRecorder && speakingRecorder.state === 'recording') {
        speakingRecorder.stop();
      } else {
        if (speakingStream) speakingStream.getTracks().forEach(track => track.stop());
        speakingStream = null;
        if (speakingRecordingInterval) clearInterval(speakingRecordingInterval);
        speakingRecordingInterval = null;
        speakingRecordingStartedAt = 0;
        updateSpeakingRecordingClock();
        const stopButton = document.getElementById('speaking-stop-record-btn');
        const startButton = document.getElementById('speaking-record-btn');
        if (stopButton) stopButton.disabled = true;
        if (startButton) startButton.disabled = false;
      }
    }

    function checkSpeaking() {
      const text = document.getElementById('speaking-input').value.trim();
      if (!text) {
        showAppNotice('Add a spoken-response transcript before requesting an evaluation.');
        document.getElementById('speaking-input').focus();
        return;
      }
      const words = countWords(text);
      const lower = text.toLocaleLowerCase();
      const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim());
      const connectors = ['because', 'although', 'however', 'therefore', 'for example', 'as a result', 'on the other hand'];
      const usedConnectors = connectors.filter(word => new RegExp(`\\b${word.replace(/\s+/g, '\\s+')}\\b`, 'i').test(text));
      const uniqueRatio = new Set((lower.match(/[\p{L}]+/gu) || [])).size / Math.max(1, words);
      const clauses = ['because', 'although', 'when', 'while', 'if', 'which', 'who', 'that'];
      const clauseCount = clauses.filter(word => new RegExp(`\\b${word}\\b`, 'i').test(text)).length;
      const fluency = words >= 90 && usedConnectors.length >= 2 ? 7.5 : words >= 45 && usedConnectors.length >= 1 ? 6.5 : words >= 20 ? 5.5 : 4.5;
      const lexical = uniqueRatio >= 0.58 ? 7.5 : uniqueRatio >= 0.45 ? 6.5 : uniqueRatio >= 0.32 ? 5.5 : 4.5;
      const grammar = sentences.length >= 5 && clauseCount >= 3 ? 7.5 : sentences.length >= 3 && clauseCount >= 1 ? 6.5 : sentences.length >= 2 ? 5.5 : 4.5;
      const pronunciation = Number(document.getElementById('pronunciation-rating').value);
      const band = ((fluency + lexical + grammar + pronunciation) / 4).toFixed(1);
      const dna = appState[activeTrack].mistakeDNA;
      if (words < 45) dna['Speaking: Development'] = (dna['Speaking: Development'] || 0) + 1;
      if (usedConnectors.length === 0) dna['Speaking: Coherence'] = (dna['Speaking: Coherence'] || 0) + 1;
      if (grammar < 6) dna['Speaking: Grammar range'] = (dna['Speaking: Grammar range'] || 0) + 1;
      appState[activeTrack].history.unshift({ date: new Date().toLocaleDateString(), module: 'Speaking', detail: `${words} words`, band, note: `${getCurrentSkillTestTitle('speaking')} · ${speakingResponseSource}; four-criterion estimate` });
      recordDailyStudy('Speaking');
      saveAppState(); renderDashboardStats(); renderHistory();
      const rep = document.getElementById('speaking-report');
      rep.innerHTML = `<strong>Estimated Speaking Band: ${band}</strong><p style="margin:6px 0;font-size:0.82rem">Offline transcript estimate from ${escapeHTML(speakingResponseSource)}; pronunciation is self-rated and cannot be measured reliably from text.</p>
        <div style="margin-top:8px;font-size:0.86rem">
          <div><strong>Fluency and coherence — ${fluency.toFixed(1)}:</strong> ${words} words across ${sentences.length} sentence units; ${usedConnectors.length} discourse linkers detected.</div>
          <div><strong>Lexical resource — ${lexical.toFixed(1)}:</strong> Approximate lexical variety ${(uniqueRatio * 100).toFixed(0)}%; add precise topic vocabulary and avoid repetition.</div>
          <div><strong>Grammatical range and accuracy — ${grammar.toFixed(1)}:</strong> ${clauseCount} complex-clause markers detected; review verb forms and agreement aloud.</div>
          <div><strong>Pronunciation — ${pronunciation.toFixed(1)} (self-rated):</strong> Consider clarity of word endings, stress on key information, and connected speech when replaying your practice.</div>
        </div>`;
      rep.classList.add('visible');
    }

    /* LOCKED EXAM MODAL + ANXIETY SIMULATOR */
    function openRealExamModal() {
      document.getElementById('real-exam-modal').classList.add('visible');
      document.getElementById('locked-modal-timer').textContent = fmtTime(lockedTime);
    }
    function closeRealExamModal() {
      if (lockedInterval) {
        showAppNotice('Locked Exam Mode is running. Use Submit & Exit to end the timed session.');
        return;
      }
      document.getElementById('real-exam-modal').classList.remove('visible');
    }
    function toggleExamAnxietyMode() {
      anxietyMode = !anxietyMode;
      document.getElementById('anxiety-toggle-btn').textContent = `Anxiety Simulator: ${anxietyMode ? 'ON' : 'OFF'}`;
      document.getElementById('locked-modal-timer').classList.toggle('danger', anxietyMode && lockedTime <= 300);
      document.getElementById('locked-modal-timer').classList.toggle('anxiety-pulse', anxietyMode && !!lockedInterval);
      if (anxietyMode) {
        const AudioContextType = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextType) {
          showAppNotice('Visual anxiety cues are enabled; this browser does not support audio cues.');
          return;
        }
        try {
          audioCtx = audioCtx || new AudioContextType();
          audioCtx.resume().catch(error => showAppNotice(`Audio cue could not start: ${error.message}`));
          playAnxietyCue();
        } catch (error) {
          showAppNotice(`Audio cue could not start: ${error.message}`);
        }
      }
    }
    function playAnxietyCue() {
      if (!anxietyMode || !audioCtx || audioCtx.state !== 'running') return;
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 520;
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.22);
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.23);
    }
    function startLockedExam() {
      if (lockedInterval) clearInterval(lockedInterval);
      stopReadingTimer();
      stopSpeakingTimer();
      stopListeningAudio();
      resetReading();
      lockedTime = 3600;
      rTime = lockedTime;
      document.getElementById('real-exam-modal').classList.add('visible');
      document.getElementById('locked-modal-timer').textContent = fmtTime(lockedTime);
      document.getElementById('close-exam-btn').disabled = true;
      document.getElementById('locked-modal-timer').classList.toggle('anxiety-pulse', anxietyMode);
      document.getElementById('locked-warning').style.display = 'none';
      lockedInterval = setInterval(() => {
        lockedTime--;
        rTime = Math.max(0, lockedTime);
        document.getElementById('locked-modal-timer').textContent = fmtTime(Math.max(0, lockedTime));
        updateReadingTimerUI();
        if ([300, 240, 180, 120, 60, 30, 10, 5].indexOf(lockedTime) !== -1) playAnxietyCue();
        if (lockedTime <= 300) {
          document.getElementById('locked-warning').style.display = 'block';
          document.getElementById('locked-modal-timer').classList.toggle('danger', anxietyMode);
        }
        persistCurrentTrackProgress();
        if (lockedTime <= 0) { finishLockedExam(); }
      }, 1000);
    }
    function finishLockedExam() {
      const autoSubmitted = lockedTime <= 0;
      if (lockedInterval) { clearInterval(lockedInterval); lockedInterval = null; }
      document.getElementById('close-exam-btn').disabled = false;
      document.getElementById('real-exam-modal').classList.remove('visible');
      document.getElementById('locked-modal-timer').classList.remove('danger');
      document.getElementById('locked-modal-timer').classList.remove('anxiety-pulse');
      document.getElementById('locked-warning').style.display = 'none';
      anxietyMode = false;
      document.getElementById('anxiety-toggle-btn').textContent = 'Anxiety Simulator: OFF';
      submitReading(autoSubmitted);
    }

    document.addEventListener('keydown', event => {
      if (event.altKey && !event.ctrlKey && !event.metaKey &&
          (event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !lockedInterval) {
        event.preventDefault();
        const total = getReadingPaper().passages.length;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        switchReadingPassage((rPassageIdx + direction + total) % total);
        return;
      }
      if (event.key === 'Escape' && document.getElementById('real-exam-modal').classList.contains('visible')) {
        event.preventDefault();
        if (lockedInterval) showAppNotice('Locked Exam Mode cannot be dismissed before submission.');
        else closeRealExamModal();
      }
    });

    /* DASHBOARD & HISTORY */
    function renderDashboardStats() {
      const td = appState[activeTrack];
      document.getElementById('stat-tests-done').textContent = td.history.length;
      document.getElementById('stat-best-band').textContent = td.history.length ? Math.max(...td.history.map(h => parseFloat(h.band))).toFixed(1) : '—';
      const dna = Object.entries(td.mistakeDNA).sort((a, b) => b[1] - a[1]);
      document.getElementById('stat-top-weakness').textContent = dna.length ? dna[0][0].split(' ')[0] : '—';
      renderBandTrendChart();
      renderDailyGoal();
    }

    function renderBandTrendChart() {
      const history = appState[activeTrack].history.slice(0, 8).reverse();
      const chart = document.getElementById('band-trend-chart');
      const trackName = activeTrack === 'academic' ? 'Academic' : 'General Training';
      document.getElementById('trend-track-label').textContent = trackName;
      document.getElementById('trend-empty').hidden = history.length > 0;
      chart.setAttribute('aria-label', `${trackName} band score trend, most recent ${history.length} results`);
      if (!history.length) {
        chart.innerHTML = '';
        return;
      }
      const left = 42, right = 620, top = 18, bottom = 178;
      const yFor = band => bottom - (Math.max(0, Math.min(9, band)) / 9) * (bottom - top);
      const xFor = index => history.length === 1 ? (left + right) / 2 : left + index * (right - left) / (history.length - 1);
      const grid = [0, 3, 6, 9].map(value => {
        const y = yFor(value);
        return `<line class="trend-gridline" x1="${left}" y1="${y}" x2="${right}" y2="${y}"></line><text class="trend-axis-label" x="8" y="${y + 4}">${value}</text>`;
      }).join('');
      const points = history.map((entry, index) => {
        const band = Number(entry.band) || 0;
        const x = xFor(index), y = yFor(band);
        const label = `${entry.module}: band ${band.toFixed(1)} (${entry.date})`;
        return `<g><title>${escapeHTML(label)}</title><circle class="trend-point" cx="${x}" cy="${y}" r="5"></circle><text class="trend-point-label" x="${x}" y="${y - 10}" text-anchor="middle">${band.toFixed(1)}</text><text class="trend-axis-label" x="${x}" y="202" text-anchor="middle">${escapeHTML(String(entry.module).slice(0, 9))}</text></g>`;
      }).join('');
      const path = history.map((entry, index) => `${index ? 'L' : 'M'} ${xFor(index)} ${yFor(Number(entry.band) || 0)}`).join(' ');
      chart.innerHTML = `${grid}<path class="trend-line" d="${path}"></path>${points}`;
    }

    function renderDailyGoal() {
      const goal = appState[activeTrack].dailyGoal || { date: '', done: {} };
      const done = goal.date === localDateKey() && goal.done ? goal.done : {};
      const count = Object.keys(done).length;
      const circumference = 2 * Math.PI * 58;
      document.getElementById('daily-goal-count').textContent = `${Math.min(count, 3)}/3`;
      document.getElementById('daily-goal-ring').style.strokeDashoffset =
        String(circumference * (1 - Math.min(count, 3) / 3));
      document.getElementById('daily-goal-status').textContent = count >= 3
        ? 'Daily study goal complete.'
        : `${count} of 3 different skill practices completed today.`;
    }

    function renderCertificate() {
      const trackName = activeTrack === 'academic' ? 'IELTS Academic' : 'IELTS General Training';
      const recent = appState[activeTrack].history.slice(0, 8);
      document.getElementById('certificate-print').innerHTML = `
        <div style="text-align:center;border-bottom:3px solid #1B234A;padding-bottom:18px">
          <div style="font-size:13px;font-weight:bold;letter-spacing:2px;color:#C92A2A">KITOB EDUCATION CENTER</div>
          <h1>EngKitob IELTS Practice Score Report</h1>
          <div>Practice record — not an official IELTS Test Report Form</div>
        </div>
        <h2>Candidate and track</h2>
        <p><strong>Candidate:</strong> ${escapeHTML(document.getElementById('candidate-name').textContent)}</p>
        <p><strong>Track:</strong> ${trackName}</p>
        <p><strong>Issued:</strong> ${escapeHTML(new Date().toLocaleDateString())}</p>
        <h2>Recent practice results</h2>
        <table><thead><tr><th>Date</th><th>Module</th><th>Result</th><th>Estimated band</th><th>Notes</th></tr></thead>
          <tbody>${recent.length ? recent.map(item => `<tr><td>${escapeHTML(item.date)}</td><td>${escapeHTML(item.module)}</td><td>${escapeHTML(item.detail)}</td><td>${escapeHTML(item.band)}</td><td>${escapeHTML(item.note)}</td></tr>`).join('') : '<tr><td colspan="5">No completed practice results are recorded for this track.</td></tr>'}</tbody>
        </table>
        <p style="margin-top:24px">EngKitob · KITOB Education Center</p>`;
    }

    function printScoreReport() {
      renderCertificate();
      window.print();
    }

    function renderHistory() {
      const hist = appState[activeTrack].history;
      document.getElementById('history-title').textContent = activeTrack === 'academic' ? 'Academic Track — Saved Score History' : 'General Training Track — Saved Score History';
      document.getElementById('history-tbody').innerHTML = hist.length
        ? hist.map(h => `<tr><td>${escapeHTML(h.date)}</td><td><strong>${escapeHTML(h.module)}</strong></td><td>${escapeHTML(h.detail)}</td><td><strong style="color:var(--track-primary-dark)">Band ${escapeHTML(h.band)}</strong></td><td>${escapeHTML(h.note)}</td></tr>`).join('')
        : `<tr><td colspan="5" style="color:var(--muted)">No completed tests yet for this track.</td></tr>`;
      renderCertificate();
    }
    function clearTrackHistory() {
      appState[activeTrack].history = [];
      appState[activeTrack].mistakeDNA = {};
      saveAppState(); renderDashboardStats(); renderHistory();
    }

    /* Boot */
    setupSkillWorkspaces();
    loadDisplayPreferences();
    initReadingSplitter();
    restoreTrackProgress();
    renderReadingState();
    initListening();
    initWriting();
    document.getElementById('writing-input').value =
      (appState[activeTrack].progress.writingDrafts || {})[wTaskIdx] || '';
    document.getElementById('speaking-input').value = appState[activeTrack].progress.speaking || '';
    document.getElementById('pronunciation-rating').value = appState[activeTrack].progress.pronunciation || '6';
    initSpeaking();
    updateWritingWordCount();
    renderReadingConversionTable();
    renderDashboardStats();
    renderHistory();
  
