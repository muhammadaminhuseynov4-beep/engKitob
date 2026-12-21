(function () {
  'use strict';

  const TOTAL_GENERATED_TESTS = 501;
  const TOPICS = {
    academic: [
      ['Coastal wetland restoration', 'ecologists', 'tidal marshes', 'sediment', 'water quality'],
      ['Low-carbon city transport', 'urban planners', 'bus corridors', 'travel time', 'air quality'],
      ['Community seed libraries', 'botanists', 'local gardens', 'germination', 'plant diversity'],
      ['Museum conservation', 'conservators', 'historic collections', 'humidity', 'material stability'],
      ['Urban tree networks', 'forestry researchers', 'street canopies', 'shade', 'summer temperature'],
      ['Renewable microgrids', 'energy engineers', 'remote settlements', 'storage', 'power reliability'],
      ['Marine sound monitoring', 'marine biologists', 'nearshore reefs', 'sound levels', 'animal movement'],
      ['Public library design', 'social researchers', 'neighbourhood libraries', 'opening hours', 'study access'],
      ['Mountain water forecasting', 'hydrologists', 'highland catchments', 'snowmelt', 'river flow'],
      ['Accessible science centres', 'education researchers', 'hands-on exhibits', 'visitor learning', 'participation'],
      ['Sustainable food markets', 'food scientists', 'regional markets', 'cold storage', 'food waste'],
      ['Historic railway landscapes', 'heritage specialists', 'former rail routes', 'land use', 'local memory'],
      ['Wildlife crossing structures', 'conservation teams', 'roadside habitats', 'animal tracks', 'road safety'],
      ['Rooftop agriculture', 'agronomists', 'commercial rooftops', 'growing season', 'local produce'],
      ['Water-sensitive architecture', 'building engineers', 'public buildings', 'rain capture', 'water demand'],
      ['Citizen astronomy projects', 'astronomers', 'school observatories', 'sky brightness', 'star visibility'],
      ['Recycled building materials', 'materials researchers', 'construction projects', 'reuse rate', 'embodied energy'],
      ['Island language archives', 'linguists', 'community archives', 'recording quality', 'language use'],
      ['Public health mapping', 'health geographers', 'regional clinics', 'travel distance', 'service access'],
      ['Pollinator-friendly farming', 'agricultural researchers', 'mixed farms', 'flowering period', 'insect abundance'],
      ['Museum learning programmes', 'learning specialists', 'regional museums', 'guided visits', 'learner confidence'],
      ['Flood-resilient neighbourhoods', 'civil engineers', 'river districts', 'drain capacity', 'flood exposure'],
      ['Urban heat observation', 'climate researchers', 'dense city blocks', 'surface temperature', 'tree cover'],
      ['Renewable energy storage', 'electrical engineers', 'community power systems', 'battery life', 'supply stability'],
      ['Repair and reuse networks', 'social scientists', 'local repair workshops', 'repair rate', 'product lifespan'],
      ['Coastal erosion records', 'geologists', 'exposed shorelines', 'cliff position', 'storm frequency'],
      ['Learning through fieldwork', 'education researchers', 'school field sites', 'observation quality', 'student recall'],
      ['Quiet design in hospitals', 'acoustic researchers', 'hospital wards', 'background noise', 'patient rest'],
      ['Small-scale fisheries', 'marine economists', 'working harbours', 'catch records', 'household income'],
      ['Digital public archives', 'information researchers', 'civic records', 'search time', 'public access']
    ],
    general: [
      ['Neighbourhood travel services', 'residents', 'local travel office', 'service hours', 'journey planning'],
      ['Community learning classes', 'adult learners', 'evening course centre', 'class dates', 'course enrolment'],
      ['Public library membership', 'library members', 'Riverside Library', 'loan period', 'book returns'],
      ['Local health appointments', 'clinic visitors', 'Harbour Health Centre', 'appointment time', 'patient access'],
      ['Workplace safety induction', 'new employees', 'Northgate Services', 'training session', 'safe working'],
      ['Staff leave arrangements', 'team members', 'Cedar Works', 'leave notice', 'shift cover'],
      ['Community garden access', 'garden volunteers', 'Willow Street Gardens', 'opening time', 'shared equipment'],
      ['Weekend market services', 'market visitors', 'Old Mill Market', 'stall booking', 'customer enquiries'],
      ['Sports centre classes', 'fitness members', 'Meadow Sports Hall', 'class schedule', 'membership renewal'],
      ['Apartment maintenance requests', 'tenants', 'Eastbank Housing', 'repair appointment', 'building access'],
      ['Museum visitor information', 'museum visitors', 'Hilltop Museum', 'guided tour', 'visitor facilities'],
      ['Bus route changes', 'bus passengers', 'Central Travel Desk', 'route notice', 'service updates'],
      ['Workplace skills training', 'staff members', 'Lakeside Office', 'course registration', 'staff development'],
      ['Childcare centre routines', 'parents', 'Maple Childcare', 'collection time', 'family information'],
      ['Recycling collection days', 'households', 'Green Lane Council', 'collection date', 'waste sorting'],
      ['Public swimming sessions', 'pool users', 'West Park Pool', 'lane timetable', 'pool access'],
      ['Community arts workshops', 'local artists', 'Market Square Studio', 'workshop booking', 'materials list'],
      ['Travel card applications', 'commuters', 'CityLink Travel', 'application form', 'fare payment'],
      ['Workplace first aid', 'shift supervisors', 'Beacon Warehouse', 'first-aid kit', 'incident reporting'],
      ['Neighbourhood repair café', 'local residents', 'Park Road Hall', 'repair session', 'item preparation'],
      ['Community centre bookings', 'club organisers', 'Elm Community Centre', 'room booking', 'event planning'],
      ['Local walking routes', 'weekend walkers', 'Visitor Information Office', 'trail distance', 'route safety'],
      ['Staff communication guidelines', 'office colleagues', 'Harbour Point Office', 'team briefing', 'work updates'],
      ['Public transport accessibility', 'passengers', 'Central Station', 'step-free route', 'station assistance'],
      ['Volunteer visitor support', 'volunteers', 'Town Heritage Room', 'visitor welcome', 'local history'],
      ['Workplace flexible schedules', 'employees', 'Northfield Design', 'schedule request', 'team coordination'],
      ['Local food collection', 'community volunteers', 'South Market Kitchen', 'collection window', 'food donation'],
      ['Library study spaces', 'students', 'Pine Street Library', 'desk reservation', 'quiet study'],
      ['Community cycling lessons', 'new cyclists', 'Bridge Street Workshop', 'lesson time', 'cycle safety'],
      ['Customer service training', 'front-desk teams', 'Meadow Services', 'training plan', 'visitor assistance']
    ]
  };

  const PLACES = ['Riverside', 'Northgate', 'Meadowfield', 'Old Mill', 'Cedar Hill', 'Westhaven', 'Hilltop', 'Eastbank', 'Willow Park', 'Lakeside'];
  const TIMES = ['08:15', '09:40', '11:20', '13:05', '14:30', '16:10', '17:45', '18:25'];
  const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const KEYWORDS = ['baseline', 'capacity', 'schedule', 'sample', 'access', 'records', 'monitoring', 'training', 'maintenance', 'review'];

  function getTopic(track, index) {
    const topics = TOPICS[track];
    const topic = topics[index % topics.length];
    const edition = Math.floor(index / topics.length) + 1;
    return {
      name: topic[0],
      people: topic[1],
      place: topic[2],
      measure: topic[3],
      outcome: topic[4],
      edition,
      site: PLACES[(index * 7 + edition) % PLACES.length],
      time: TIMES[(index + edition) % TIMES.length],
      day: WEEKDAYS[(index * 3 + edition) % WEEKDAYS.length],
      keyword: KEYWORDS[(index + edition * 2) % KEYWORDS.length],
      year: 2018 + ((index * 3 + edition) % 9),
      value: 12 + ((index * 11 + edition * 7) % 79),
      secondValue: 20 + ((index * 13 + edition * 5) % 71)
    };
  }

  function buildCatalog(track, skill) {
    return Array.from({ length: TOTAL_GENERATED_TESTS }, (_unused, offset) => {
      const topic = getTopic(track, offset);
      const number = offset + 1;
      const id = `${track}-${skill}-${String(number).padStart(3, '0')}`;
      const trackName = track === 'academic' ? 'Academic' : 'General Training';
      return {
        id,
        number,
        topic: topic.name,
        title: `${trackName} ${skillTitle(skill)} Test ${String(number).padStart(3, '0')} · ${topic.name}`,
        detail: `${topic.name} · Original ${skillTitle(skill)} practice · Test ${number} of ${TOTAL_GENERATED_TESTS}`,
        source: 'generated',
        generatedIndex: offset,
        track
      };
    });
  }

  function skillTitle(skill) {
    return skill.charAt(0).toUpperCase() + skill.slice(1);
  }

  function paragraph(label, text) {
    return { label, text };
  }

  function readingQuestion(num, type, text, answer, explanation, options, inputType) {
    return {
      num,
      type,
      text,
      answer,
      exp: explanation,
      ...(options ? { options } : {}),
      ...(inputType ? { inputType } : {})
    };
  }

  function academicPassage(topic, testNumber, passageNumber) {
    const metric = `${topic.measure} ${topic.value + passageNumber}`;
    const outcome = `${topic.outcome} ${topic.secondValue - passageNumber}`;
    const keywords = [
      topic.keyword,
      'representative sample',
      'seasonal record',
      'quality check',
      'shared protocol',
      'follow-up survey'
    ];
    const paragraphs = [
      paragraph('A', `In ${topic.site}, ${topic.people} have examined ${topic.name.toLowerCase()} as a practical response to changing local conditions. Their initial survey, recorded in ${topic.year + passageNumber}, described why the work matters and identified a gap in earlier records. The project does not assume that one location represents every region. Instead, it treats local observations as a starting point for comparison, documenting who collected them, when they were made and which conditions may have affected the result. The team labels this first set of observations the ${keywords[0]} for Test ${testNumber}. This distinction is important because local evidence can be precise without being typical. The researchers therefore describe the surrounding land use, the people who rely on the site and any recent changes that might influence the measurements. Their report is intended to help readers judge the evidence, not simply to advertise the project.`),
      paragraph('B', `The study design combines repeated measurements with interviews from people who use the site. At ${topic.time} on ${topic.day}, observers follow the same route and record ${metric}; they then compare it with a second measure of ${outcome}. A written protocol defines the equipment, units and sampling interval, reducing differences between teams. Researchers also keep a field log when weather or access changes the planned procedure. Those notes do not replace measurements, but they help explain why two apparently similar visits might produce different values. Before each visit, the coordinator checks the equipment against a reference and confirms that the route remains safe. Where a location cannot be reached, the team records the missed observation rather than quietly substituting a value from a nearby site. This makes the dataset less tidy, but preserves an honest account of how it was assembled.`),
      paragraph('C', `Early results show that ${topic.keyword} is most useful when observations are collected across several visits rather than during one unusually favourable period. The first estimate was ${topic.value + passageNumber} units, while the later reading was ${topic.secondValue - passageNumber}. These figures describe this site only; they are not a guarantee of the same outcome elsewhere. A separate quality check compares a portion of the records with an independent reading. If a mismatch appears, the team reviews the original notes before deciding whether to repeat the measurement or report the uncertainty. The reviewers also compare the timing of the readings, since a short-term change may be meaningful at one hour and misleading over a full season. Publishing both the method and the range of observed values allows another group to repeat the exercise and assess whether the pattern is robust.`),
      paragraph('D', `The researchers identify two limitations. First, the available sample contains more observations from accessible locations, so it may under-represent sites that are difficult to reach. Second, people may change their behaviour after learning that a survey is taking place. To reduce these effects, the team records the sampling effort and makes the visit schedule public. It does not claim that these steps remove bias completely. Instead, the published report states which groups and conditions are missing, allowing later studies to target the gaps. A further difficulty is that local services and environmental conditions can change during a long project, making results collected several years apart less directly comparable. The team keeps dated records of these changes and uses the same definitions wherever possible. Readers are asked to treat the findings as evidence with stated boundaries, rather than as a complete account of every site.`),
      paragraph('E', `Local partners helped choose a suitable time for fieldwork and explained which routines could be disrupted by a visit. Their knowledge changed the schedule but did not replace the measurement rules used by the research team. Participants can review a plain-language summary and request corrections to factual details about their contribution. The project stores contact information separately from the observation file, limiting access to personal data. This arrangement aims to make collaboration useful without implying that every participant agrees with the researchers' interpretation. The team also returns to the community after the analysis, describing what can and cannot be concluded and inviting questions about future work. Such discussion does not guarantee agreement, but it makes decisions about access and practical use more transparent. The authors regard this exchange as part of responsible fieldwork, not as evidence that the measurements are automatically correct.`),
      paragraph('F', `The next stage is a follow-up survey at additional sites, using the same definitions while recording any local adjustments. The authors recommend comparing the pattern across seasons before making a wider claim about ${topic.name.toLowerCase()}. They also propose publishing the protocol and the limitations alongside the results. Their conclusion is measured: the present evidence helps identify a promising approach, but it does not establish a universal rule. Continued observation, open records and discussion with local users are needed before the method can guide decisions in other settings. A later study may confirm the early pattern, reveal an alternative explanation or show that the outcome depends on conditions not measured in the first project. In each case, a clear account of the original method will make the new evidence easier to interpret. The researchers argue that this gradual process is more reliable than treating one encouraging result as a final answer.`)
    ];

    return {
      title: `Passage ${passageNumber}: ${topic.name} — evidence from ${topic.site}`,
      meta: `Academic · Paragraphs A–F · Questions ${passageNumber === 1 ? '1–13' : passageNumber === 2 ? '14–26' : '27–40'}`,
      paragraphs,
      questions: []
    };
  }

  function generalPassage(topic, testNumber, sectionNumber) {
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    const everyday = sectionNumber === 1;
    const workplace = sectionNumber === 2;
    const heading = everyday
      ? 'Community notices and services'
      : workplace
        ? 'Staff information and workplace procedures'
        : `Why ${topic.name.toLowerCase()} matters`;
    const paragraphs = labels.map((label, index) => {
      const place = `${topic.site} ${['Service Desk', 'Learning Room', 'Public Hall', 'Customer Office', 'Main Centre', 'Community Hub'][index]}`;
      const statement = everyday
        ? `${label} — ${place}: Open on ${WEEKDAYS[(testNumber + index) % WEEKDAYS.length]}, ${topic.time}–${TIMES[(index + testNumber) % TIMES.length]}. Bookings for ${topic.name.toLowerCase()} are confirmed at the desk. Bring proof of address and quote reference ${testNumber}${index + 21}. The service is closed on public holidays.`
        : workplace
          ? [
            `${label} — Induction: Employees working with ${topic.name.toLowerCase()} must complete the ${topic.keyword} briefing before their first shift. The team leader records attendance, explains the reporting route and asks staff to request schedule changes at least ${2 + testNumber % 5} working days in advance.`,
            `${label} — Breaks: Staff should agree break times with the shift supervisor so that the service remains covered. Employees record any change in the shared rota before leaving their work area.`,
            `${label} — Equipment: Tools are returned to the labelled store after use. Report damage to the equipment officer before the end of the shift; do not attempt an unauthorised repair.`,
            `${label} — Leave: Submit planned leave through the staff portal at least ${5 + testNumber % 8} working days in advance. The manager confirms the decision after checking team cover.`,
            `${label} — Incidents: Inform the supervisor immediately after an accident or near miss. The first-aid kit is beside the staff entrance, and an incident form should be completed before the shift ends.`,
            `${label} — Development: Staff can book a skills session through the training coordinator. Attendance is recorded, and employees receive a copy of the updated procedure after the session.`
          ][index]
          : `${label}. Residents in ${topic.site} have increasingly discussed ${topic.name.toLowerCase()} as local routines change. A community survey in ${topic.year + index} recorded ${topic.measure} ${topic.value + index} and compared the result with ${topic.outcome} ${topic.secondValue - index}. The figures are useful, but they describe only the people who took part. Organisers therefore explain how the sample was gathered and invite readers to compare it with their own experience. ${[
            'The discussion began after residents noticed that familiar patterns were changing. Some people welcomed the new arrangements, while others asked whether the benefits reached every part of the neighbourhood. Rather than relying on a few striking examples, organisers invited participants to describe their experience and noted when the accounts differed. This approach does not make the survey complete, but it helps explain why a single average can conceal important differences between groups. The report also sets out the questions that were asked, so that readers can understand what the figures represent and what they leave out.',
            'A local committee reviewed the information before sharing it more widely. Members checked that the wording was clear, that dates referred to the same period and that the summary did not imply a cause which the survey had not tested. They also considered whether a change in routine might have affected who responded. These checks are modest, but they make the account easier to question and improve. Readers are encouraged to distinguish observations from opinions and to consider whether another source might offer a different perspective.',
            'The findings are not presented as a prediction of what will happen next. Conditions can change when funding, staffing or public demand changes, and a later survey may produce another pattern. For that reason, the organisers recommend repeating the questions after a suitable interval and recording any changes to the method. If the results remain similar, confidence in the pattern may increase. If they differ, the change itself can prompt further investigation. Either outcome is more informative than treating a one-time count as a permanent description of community life.',
            'People who took part also raised practical questions about how the information should be used. Some wanted a short summary for residents, while others asked for a detailed account that service planners could consult. The committee decided to provide both, using plain language in the first version and notes about the method in the second. Personal details were not included in the public report. This arrangement made the main findings accessible while reducing the risk that individual responses could be identified.',
            'The survey has therefore become one part of a broader conversation rather than the final word on the issue. Community groups can use it to identify questions for meetings, and local organisations can compare its results with records they already hold. Any comparison needs care because different sources may cover different periods or populations. By making those limits visible, the organisers hope that future discussion will focus on what the evidence can support and on what additional information would be useful.',
            'The article concludes that practical improvement depends on both evidence and continued public discussion. A useful report states how information was gathered, acknowledges whose views may be missing and avoids promising results that have not yet been observed. Residents can then decide whether the findings match their experience and identify questions for a later review. This process takes longer than announcing a quick solution, but it gives local decisions a firmer basis. The organisers plan to share an update after the next round of observations.'
          ][index]}`;
      return paragraph(label, statement);
    });
    const range = sectionNumber === 1 ? 'Questions 1–14' : sectionNumber === 2 ? 'Questions 15–27' : 'Questions 28–40';
    return { title: `Section ${sectionNumber}: ${heading}`, meta: `General Training · ${everyday ? 'Everyday notices' : workplace ? 'Workplace information' : 'General-interest article'} · ${range} · Paragraphs A–F`, paragraphs, questions: [] };
  }

  function generalQuestionPlan(topic, testNumber, sectionNumber) {
    if (sectionNumber === 1) {
      const reference = `${testNumber}21`;
      const openingDay = WEEKDAYS[testNumber % WEEKDAYS.length];
      return [
        ['True/False/Not Given', 'The notice says the service is closed on public holidays.', 'TRUE', 'Paragraph A states that the service is closed on public holidays.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
        ['True/False/Not Given', 'The notice says bookings are confirmed at the desk.', 'TRUE', 'Paragraph A says bookings are confirmed at the desk.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
        ['Matching Information', `Which text gives reference ${reference}?`, 'A', 'Text A includes the reference number for the booking.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'A'],
        ['Matching Information', `Which text opens on ${openingDay}?`, 'A', 'Text A gives the opening schedule for that day.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'A'],
        ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS AND/OR A NUMBER. Visitors should quote reference ______.', reference, `Text A gives reference ${reference}.`, null, 'text', 'A'],
        ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the text. The schedule begins on ______.', openingDay, `Text A begins the opening schedule on ${openingDay}.`, null, 'text', 'A'],
        ['Multiple Choice', 'Where are bookings confirmed?', 'B', 'Text A says bookings are confirmed at the desk.', ['A. By post', 'B. At the desk', 'C. In the car park', 'D. By telephone only'], null, 'A'],
        ['Multiple Choice', 'What should visitors bring?', 'C', 'Text A asks visitors to bring proof of address.', ['A. A photograph', 'B. A staff pass', 'C. Proof of address', 'D. A completed medical form'], null, 'A'],
        ['Matching Headings', 'Choose the best heading for Text A.', 'ii', 'Text A combines opening hours, booking details and the required reference.', ['i. Staff holiday policy', 'ii. Opening times and booking details', 'iii. A route map', 'iv. Equipment instructions'], null, 'A'],
        ['Matching Headings', 'Choose the best heading for Text B.', 'i', 'Text B is another service notice with public access information.', ['i. Information for service visitors', 'ii. A staff appraisal', 'iii. A research conclusion', 'iv. A safety incident report'], null, 'B'],
        ['Yes/No/Not Given', 'Visitors need a reference number when making a booking.', 'YES', 'Text A asks visitors to quote a reference number.', ['YES', 'NO', 'NOT GIVEN'], null, 'A'],
        ['Summary Completion', 'Complete the summary with NO MORE THAN TWO WORDS from the text. Booking is confirmed at the ______.', 'desk', 'Text A confirms bookings at the desk.', null, 'text', 'A'],
        ['Multiple Choice', 'When is the service closed?', 'D', 'Text A states that the service is closed on public holidays.', ['A. Every Friday', 'B. At lunchtime', 'C. On the first Monday', 'D. On public holidays'], null, 'A']
      ];
    }
    if (sectionNumber === 2) {
      const noticeDays = 2 + (testNumber % 5);
      return [
        ['True/False/Not Given', 'Staff must complete a briefing before their first shift.', 'TRUE', 'Paragraph A requires completion of the briefing before the first shift.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
        ['True/False/Not Given', `Schedule changes should be requested at least ${noticeDays} working days in advance.`, 'TRUE', 'Paragraph A specifies the advance notice for schedule changes.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
        ['Matching Information', 'Which paragraph explains that attendance is recorded?', 'A', 'Paragraph A says the team leader records attendance.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'A'],
        ['Matching Information', 'Which paragraph tells staff who explains the reporting route?', 'A', 'Paragraph A assigns this explanation to the team leader.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'A'],
        ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the text. Staff attend a ______ briefing.', topic.keyword, `Paragraph A names the ${topic.keyword} briefing.`, null, 'text', 'A'],
        ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the text. Schedule changes need several working ______ in advance.', 'days', 'Paragraph A states the number of working days required in advance.', null, 'text', 'A'],
        ['Multiple Choice', 'What must employees complete before their first shift?', 'B', 'Paragraph A says employees must complete the briefing.', ['A. A customer survey', 'B. The briefing', 'C. A leave form', 'D. A driving test'], null, 'A'],
        ['Multiple Choice', 'How far in advance should schedule changes be requested?', 'C', `Paragraph A gives ${noticeDays} working days' notice.`, ['A. On the same day', 'B. One calendar month', `C. ${noticeDays} working days`, 'D. After the shift'], null, 'A'],
        ['Matching Headings', 'Choose the best heading for Paragraph A.', 'ii', 'Paragraph A sets out induction and scheduling requirements.', ['i. Customer complaint process', 'ii. Induction and shift arrangements', 'iii. Travel directions', 'iv. Annual sales figures'], null, 'A'],
        ['Matching Headings', 'Choose the best heading for Paragraph B.', 'iv', 'Paragraph B continues the practical staff procedures.', ['i. A research abstract', 'ii. A visitor timetable', 'iii. A product review', 'iv. Day-to-day workplace guidance'], null, 'B'],
        ['Yes/No/Not Given', 'Employees may request schedule changes without advance notice.', 'NO', 'Paragraph A requires requests several working days in advance.', ['YES', 'NO', 'NOT GIVEN'], null, 'A'],
        ['Summary Completion', 'Complete the summary with NO MORE THAN TWO WORDS from the text. The team leader records staff ______.', 'attendance', 'Paragraph A says the team leader records attendance.', null, 'text', 'A'],
        ['Multiple Choice', 'Who records staff attendance?', 'A', 'Paragraph A says the team leader records attendance.', ['A. The team leader', 'B. A customer', 'C. A building visitor', 'D. The course applicant'], null, 'A']
      ];
    }
    const laterMeasure = topic.value + 2;
    return [
      ['True/False/Not Given', `The article discusses ${topic.name.toLowerCase()} in ${topic.site}.`, 'TRUE', 'Paragraph A introduces the topic and location.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
      ['True/False/Not Given', `The recorded ${topic.measure} figure in Paragraph C is ${laterMeasure}.`, 'TRUE', 'Paragraph C gives this figure for the measure.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'C'],
      ['Matching Information', 'Which paragraph introduces the local issue?', 'A', 'Paragraph A introduces the local discussion.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'A'],
      ['Matching Information', 'Which paragraph gives a comparison of recorded figures?', 'C', 'Paragraph C compares the local measures.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'C'],
      ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. The figures come from a community ______.', 'survey', 'Paragraph C refers to a community survey.', null, 'text', 'C'],
      ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. The report compares local ______.', 'residents', 'Paragraph A describes the residents taking part.', null, 'text', 'A'],
      ['Multiple Choice', 'What does the article say the figures describe?', 'B', 'Paragraph A explains that the figures describe only people who took part.', ['A. Every resident in the country', 'B. The people who took part', 'C. Visitors from overseas only', 'D. Future population estimates'], null, 'A'],
      ['Multiple Choice', 'What is compared with the main measure?', 'C', 'Paragraph C compares the main measure with the stated outcome.', ['A. A school timetable', 'B. A staff rota', 'C. A second local measure', 'D. A postal address'], null, 'C'],
      ['Matching Headings', 'Choose the best heading for Paragraph A.', 'i', 'Paragraph A introduces the local issue and explains why it is discussed.', ['i. The local context', 'ii. A staff instruction', 'iii. A travel booking form', 'iv. A product catalogue'], null, 'A'],
      ['Matching Headings', 'Choose the best heading for Paragraph C.', 'iii', 'Paragraph C reports the survey measures and their comparison.', ['i. A list of building rules', 'ii. A description of a journey', 'iii. Comparing the survey results', 'iv. An unrelated history'], null, 'C'],
      ['Yes/No/Not Given', 'The article claims that every resident took part in the survey.', 'NO', 'Paragraph A says the figures describe only the people who took part.', ['YES', 'NO', 'NOT GIVEN'], null, 'A'],
      ['Summary Completion', 'Complete the summary with NO MORE THAN TWO WORDS from the passage. Readers are invited to compare the results with their own ______.', 'experience', 'Paragraph F invites readers to compare the results with their own experience.', null, 'text', 'F'],
      ['Multiple Choice', 'Why does the article explain how the sample was gathered?', 'D', 'Paragraph A says the sampling method helps readers interpret the figures.', ['A. To guarantee every resident participated', 'B. To replace the survey', 'C. To set workplace schedules', 'D. To help readers interpret the results'], null, 'A']
    ];
  }

  function buildReading(track, index, topic) {
    const sections = track === 'academic'
      ? [academicPassage(topic, index + 1, 1), academicPassage(topic, index + 1, 2), academicPassage(topic, index + 1, 3)]
      : [generalPassage(topic, index + 1, 1), generalPassage(topic, index + 1, 2), generalPassage(topic, index + 1, 3)];
    const lengths = track === 'academic' ? [13, 13, 14] : [14, 13, 13];
    let number = 1;
    sections.forEach((section, passageIndex) => {
      const value = topic.keyword;
      const plan = track === 'academic' ? [
          ['True/False/Not Given', `The study of ${topic.name.toLowerCase()} used observations from ${topic.site}.`, 'TRUE', 'Paragraph A identifies the study location and its observations.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'A'],
          ['True/False/Not Given', `The later ${topic.measure} reading was ${topic.secondValue - (passageIndex + 1)} units.`, 'TRUE', 'Paragraph C gives the later reading and its value.', ['TRUE', 'FALSE', 'NOT GIVEN'], null, 'C'],
          ['Matching Information', 'Which paragraph describes how the project checked the quality of its records?', 'C', 'Paragraph C describes an independent quality check and review of mismatches.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'C'],
          ['Matching Information', 'Which paragraph explains that the evidence should not be treated as universal?', 'F', 'Paragraph F limits the conclusion to the evidence gathered so far.', ['A', 'B', 'C', 'D', 'E', 'F'], null, 'F'],
          ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. The study recorded a local ______.', value, `Paragraph A identifies the ${value} used in the study.`, null, 'text', 'A'],
          ['Note Completion', 'Complete the note. Use NO MORE THAN TWO WORDS from the passage. The later ______ was compared with the first estimate.', 'reading', 'Paragraph C compares the later reading with the first estimate.', null, 'text', 'C'],
          ['Multiple Choice', 'Why did the team keep a field log?', 'B', 'Paragraph B explains that the log records changed conditions and clarifies differences between visits.', ['A. To replace the measurements', 'B. To explain changes to the planned procedure', 'C. To exclude local observations', 'D. To guarantee identical results'], null, 'B'],
          ['Multiple Choice', 'What limitation does the report acknowledge?', 'A', 'Paragraph D says accessible locations are over-represented in the sample.', ['A. Accessible locations may be over-represented', 'B. No measurements were repeated', 'C. The project had no written protocol', 'D. Participants selected every result'], null, 'D'],
          ['Matching Headings', 'Choose the best heading for Paragraph C.', 'ii', 'Paragraph C focuses on interpreting early results and checking the records.', ['i. A schedule for staff holidays', 'ii. Checking what the early figures show', 'iii. A universal solution for every site', 'iv. Replacing local partners'], null, 'C'],
          ['Matching Headings', 'Choose the best heading for Paragraph E.', 'iv', 'Paragraph E describes the role of local partners and responsible data handling.', ['i. The cost of new equipment', 'ii. A seasonal change in weather', 'iii. A list of measurement errors', 'iv. Working with local partners'], null, 'E'],
          ['Yes/No/Not Given', 'The authors say the method has already been proved effective in every region.', 'NO', 'Paragraph F says the present evidence does not establish a universal rule.', ['YES', 'NO', 'NOT GIVEN'], null, 'F'],
          ['Summary Completion', 'Complete the summary with NO MORE THAN TWO WORDS from the passage. The project plans a follow-up ______ at additional sites.', 'survey', 'Paragraph F names a follow-up survey.', null, 'text', 'F'],
          ['Multiple Choice', 'What do the authors recommend before making a wider claim?', 'C', 'Paragraph F recommends comparing the pattern across seasons.', ['A. Removing the field log', 'B. Publishing only the highest value', 'C. Comparing observations across seasons', 'D. Stopping local discussion'], null, 'F']
      ] : generalQuestionPlan(topic, index + 1, passageIndex + 1);
      const count = lengths[passageIndex];
      section.questions = Array.from({ length: count }, (_unused, localIndex) => {
        const [type, prompt, answer, explanation, options, inputType, label] = plan[localIndex % plan.length];
        const source = section.paragraphs.find(item => item.label === label);
        const suffix = localIndex >= plan.length ? ` (Test ${index + 1}, item ${localIndex + 1})` : '';
        const text = `${prompt}${suffix}`;
        const exp = `${explanation} Source paragraph ${label} states: ${source.text.slice(0, 115).trim()}`;
        const question = readingQuestion(number++, type, text, answer, exp, options, inputType);
        return question;
      });
    });
    return {
      id: `${track}-reading-${String(index + 1).padStart(3, '0')}`,
      title: `${track === 'academic' ? 'Academic' : 'General Training'} Reading Test ${String(index + 1).padStart(3, '0')}: ${topic.name}`,
      passages: sections
    };
  }

  function buildListening(track, index, topic) {
    const ref = `${String(index + 1).padStart(3, '0')}-${String(21 + index % 70)}`;
    const transcript = [
      `Section 1. Receptionist: Good morning, ${topic.site} ${topic.people} desk. What can I do for you? Visitor: I would like to arrange ${topic.name.toLowerCase()}. Receptionist: The next appointment is on ${topic.day} at ${topic.time}. Please arrive ten minutes early and bring reference ${ref}.`,
      `Section 2. Guide: Welcome to the ${topic.site} centre. The main entrance is beside the public garden, not the car park. Our information counter opens at 9:00. If you need assistance, speak to a member of staff wearing a green badge. The short orientation begins in Room ${1 + index % 8}.`,
      `Section 3. Student: Our project compares ${topic.measure} with ${topic.outcome}. Tutor: Keep the same method at each site and record the conditions in a field notebook. Student: We have scheduled the second visit for ${topic.day}. Tutor: Good. Send me the summary by ${TIMES[(index + 3) % TIMES.length]} on the following day.`,
      `Section 4. Lecturer: The final report should begin with the main finding, then explain the sampling method. The team recorded ${topic.value + index % 13} observations at the first site. Avoid claiming that this figure applies everywhere. Include a short limitations section and submit the report through the course office.`
    ].join('\n\n');
    const items = [
      [`Which day is the appointment?`, topic.day, 'Section 1 gives the appointment day.'],
      [`What time is the appointment?`, topic.time, 'Section 1 states the appointment time.'],
      [`Which reference must the visitor bring?`, ref, 'Section 1 gives the booking reference.'],
      [`How early should the visitor arrive?`, 'ten minutes', 'Section 1 asks the visitor to arrive ten minutes early.'],
      [`Where is the main entrance in relation to the public garden?`, 'beside', 'Section 2 says the main entrance is beside the public garden.'],
      [`What colour badge does the staff member wear?`, 'green', 'Section 2 identifies the green badge.'],
      [`Which room hosts the orientation?`, String(1 + index % 8), 'Section 2 gives the room number.'],
      [`What time does the counter open?`, '9:00', 'Section 2 says the counter opens at 9:00.'],
      [`What does the project compare?`, topic.measure, 'Section 3 names the first measure.'],
      [`What should the team use to record conditions?`, 'field notebook', 'Section 3 recommends a field notebook.'],
      [`When is the second visit scheduled?`, topic.day, 'Section 3 gives the second visit day.'],
      [`When should the summary be sent?`, TIMES[(index + 3) % TIMES.length], 'Section 3 gives the submission time.'],
      [`How many observations were recorded at the first site?`, String(topic.value + index % 13), 'Section 4 gives the observation total.'],
      [`What should follow the main finding?`, 'sampling method', 'Section 4 says to explain the sampling method next.'],
      [`Which section should describe uncertainty?`, 'limitations', 'Section 4 asks for a limitations section.'],
      [`Where should the report be submitted?`, 'course office', 'Section 4 names the course office.'],
      [`What is the visitor arranging?`, topic.name.toLowerCase(), 'Section 1 identifies the requested service.'],
      [`Which entrance is beside the public garden?`, 'main entrance', 'Section 2 locates the entrance beside the garden.'],
      [`What should stay consistent between sites?`, 'method', 'Section 3 asks students to use the same method.'],
      [`Does the first-site figure apply everywhere?`, 'no', 'Section 4 warns against generalising the site figure.']
    ];
    return {
      id: `${track}-listening-${String(index + 1).padStart(3, '0')}`,
      title: `${track === 'academic' ? 'Academic' : 'General Training'} Listening Test ${String(index + 1).padStart(3, '0')}: ${topic.name}`,
      transcript,
      questions: items.map(([text, answer, exp], questionIndex) => ({
        num: questionIndex + 1,
        text,
        answer,
        exp
      }))
    };
  }

  function modelAnswer(topic, task, testNumber, track) {
    const audience = track === 'academic' ? 'researchers and local planners' : 'residents and service staff';
    if (task === 1) {
      return `The information summarises a local review of ${topic.name.toLowerCase()} in ${topic.site}. Overall, the findings suggest that the service has developed steadily, although access and reliability remain important considerations. The first measurement was ${topic.value + testNumber % 17}, compared with ${topic.secondValue + testNumber % 13} in the later review. This represents a clear change over the period, but the figures should be interpreted in the context of the method used.\n\nAt the beginning of the review, the team focused on ${topic.measure}. This provided a useful baseline against which subsequent observations could be compared. By the later assessment, attention had also turned to ${topic.outcome}. The two measures do not describe exactly the same aspect of the service, so they should not be treated as interchangeable. Nevertheless, considered together, they give a broader picture than either figure alone.\n\nThe review also highlights a practical issue: results may differ between locations and times of day. A single visit cannot establish a lasting trend, particularly when access, staffing or weather changes. Repeating the measurements with the same procedure would make future comparisons more reliable. The evidence therefore indicates progress, while also showing why continued monitoring is needed before a firm conclusion is reached.`;
    }
    return `The question of how best to improve ${topic.name.toLowerCase()} is increasingly important to ${audience}. In my view, a successful approach should combine practical improvements with careful planning, rather than relying on a single measure.\n\nThe first reason is that well-organised services respond more effectively to people's needs. When information is clear and arrangements are predictable, individuals can make informed choices and staff can use their time more efficiently. For example, a local team could publish a straightforward schedule, explain how to request assistance and review feedback at regular intervals. These steps are relatively affordable, yet they can remove avoidable confusion. Moreover, a consistent process makes it easier to identify which parts of a service are working and where further support is required.\n\nA second consideration is fairness. Improvements should not benefit only people who are already confident, well connected or able to travel easily. Planners need to consult a range of users, including those whose circumstances are less visible. Although consultation takes time, it can reveal barriers that might otherwise be missed. The resulting design is more likely to be useful to the wider community. At the same time, decisions should be guided by reliable evidence rather than by the loudest opinion. A trial programme, followed by an open evaluation, provides a sensible way to balance these aims.\n\nThere are, of course, limits to what one organisation can achieve. Funding may be restricted, and changes can take time to become familiar. These difficulties are not a reason to postpone every improvement. Instead, a phased plan allows a team to begin with the most urgent needs, measure the results and adjust its approach. Clear communication is essential throughout this process so that users understand both the benefits and the constraints. Staff should also receive enough training to apply a new procedure consistently. Where possible, an organisation can test the change with a small group first, invite comments from people who use the service and publish a short account of what was altered. This makes later decisions more accountable and prevents a temporary difficulty from being mistaken for a permanent failure.\n\nIn conclusion, ${topic.name.toLowerCase()} can be improved through practical organisation, inclusive consultation and regular evaluation. A balanced strategy is more likely to produce lasting benefits than a quick solution that has not been tested.`;
  }

  function buildWriting(track, index, topic) {
    const letterPrompt = track === 'general';
    const taskOneLabel = letterPrompt ? 'Task 1 · Letter' : 'Task 1 · Report';
    const taskOnePrompt = letterPrompt
      ? `Write a letter to the coordinator of ${topic.site} about ${topic.name.toLowerCase()}. Explain why you are writing, describe what information or assistance you need, and suggest a suitable way to resolve the matter.`
      : `The table summarises a local review of ${topic.name.toLowerCase()} in ${topic.site}. Compare the figures for ${topic.measure} (${topic.value + index % 17}) and ${topic.outcome} (${topic.secondValue + index % 13}), and summarise the main features.`;
    const taskTwoPrompt = `Some people believe that local organisations should prioritise ${topic.name.toLowerCase()}, while others think resources should be spent on different community needs. Discuss both views and give your own opinion.`;
    return {
      id: `${track}-writing-${String(index + 1).padStart(3, '0')}`,
      title: `${track === 'academic' ? 'Academic' : 'General Training'} Writing Test ${String(index + 1).padStart(3, '0')}: ${topic.name}`,
      writing: [
        { label: taskOneLabel, target: 150, prompt: taskOnePrompt, model: modelAnswer(topic, 1, index + 1, track), chart: { title: `Local ${topic.name.toLowerCase()} review · Test ${index + 1}`, rows: [[topic.measure, topic.value + index % 17], [topic.outcome, topic.secondValue + index % 13]] } },
        { label: 'Task 2 · Essay', target: 250, prompt: taskTwoPrompt, model: modelAnswer(topic, 2, index + 1, track) }
      ]
    };
  }

  function buildSpeaking(track, index, topic) {
    const familiar = track === 'academic' ? 'a subject you have studied recently' : 'a useful service in your neighbourhood';
    return {
      id: `${track}-speaking-${String(index + 1).padStart(3, '0')}`,
      title: `${track === 'academic' ? 'Academic' : 'General Training'} Speaking Test ${String(index + 1).padStart(3, '0')}: ${topic.name}`,
      speaking: {
        parts: [
          { title: 'Part 1 — Introduction and interview', questions: [`How familiar are you with ${topic.name.toLowerCase()}?`, `When do people in ${topic.site} usually use this service or facility?`, 'Do you prefer to plan activities in advance or decide at the last moment?', `What makes ${topic.outcome} important in everyday life?`] },
          { title: 'Part 2 — Individual long turn', questions: [`Describe ${familiar}. Say where it is or what it involves, when you first learned about it, how people benefit from it, and explain what could make it better. You have one minute to prepare and should speak for up to two minutes.`] },
          { title: 'Part 3 — Discussion', questions: [`How can communities improve ${topic.name.toLowerCase()} for people with different needs?`, 'Should local decisions be based mainly on professional advice or public consultation?', 'How might new technology change the way this service is delivered?', 'What responsibilities do employers or local authorities have for improving public services?'] }
        ]
      }
    };
  }

  function buildTest(track, skill, index) {
    if (track !== 'academic' && track !== 'general') throw new TypeError('Unknown IELTS track.');
    if (!['reading', 'listening', 'writing', 'speaking'].includes(skill)) throw new TypeError('Unknown IELTS skill.');
    if (!Number.isInteger(index) || index < 0 || index >= TOTAL_GENERATED_TESTS) throw new RangeError('Generated test index is outside the bank.');
    const topic = getTopic(track, index);
    if (skill === 'reading') return buildReading(track, index, topic);
    if (skill === 'listening') return buildListening(track, index, topic);
    if (skill === 'writing') return buildWriting(track, index, topic);
    return buildSpeaking(track, index, topic);
  }

  window.ENGKITOB_BANK = Object.freeze({
    totalGeneratedTests: TOTAL_GENERATED_TESTS,
    buildCatalog,
    buildTest
  });
}());
