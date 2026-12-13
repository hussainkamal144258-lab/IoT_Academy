const LANGUAGES = ['en', 'rw', 'ar']

const localized = (value, language) =>
  typeof value === 'string' ? value : value?.[language] || value?.en || ''

const words = {
  en: {
    objectives: (title) => [
      `Explain the main idea of ${title} in your own words.`,
      'Name important parts and describe what each one does.',
      'Follow the safe activity and explain what you observed.',
      'Connect the lesson idea to a real IoT example.',
    ],
    mistakes: [
      ['Changing many things at once', 'Test one change at a time and write down what happened.'],
      ['Guessing what a reading means', 'Check the label, unit, and sensor guide before deciding.'],
      ['Connecting parts while powered', 'Disconnect USB power first and ask an adult to check the circuit.'],
    ],
    questions: [
      'Which choice best describes the main idea of this lesson?',
      'What does this lesson’s first key term mean?',
      'Which approach is safest for the practical activity?',
      'What is a good next step when following the process?',
      'What should you do if a result is unexpected?',
    ],
    safety: 'Use only adult-checked USB, 3.3V, or 5V learning circuits; never use household mains electricity.',
    safe: 'Use a safe USB/3.3V/5V circuit with adult checking.',
    unsafe: 'Connect the project to household mains electricity.',
    random: 'Change wires while the circuit is powered.',
    choice: 'Check the parts and test one change at a time.',
    choices: ['Follow the activity instructions and check the result.', 'Skip the test and guess that it works.', 'Use a higher voltage to make it work faster.'],
    recap: ['Understand the lesson’s main idea.', 'Use the key words to explain how the system works.', 'Test safely and learn from what you observe.'],
  },
  rw: {
    objectives: (title) => [
      `Sobanura igitekerezo nyamukuru cya ${title} uko ubyumva.`,
      'Vuga ibice by’ingenzi n’umurimo buri kimwe gikora.',
      'Kurikiza igikorwa gitekanye usobanure ibyo wabonye.',
      'Huza igitekerezo cy’isomo n’urugero rwa IoT rwo mu buzima.',
    ],
    mistakes: [
      ['Guhindura ibintu byinshi icyarimwe', 'Gerageza impinduka imwe icyarimwe wandike ibyabaye.'],
      ['Gukeka icyo igipimo gisobanura', 'Banza urebe izina, igipimo n’amabwiriza ya sensor.'],
      ['Guhuza ibice umuriro ukiriho', 'Banza uzimye USB usabe umuntu mukuru kugenzura circuit.'],
    ],
    questions: [
      'Ni ikihe gisubizo gisobanura neza igitekerezo nyamukuru cy’iri somo?',
      'Ijambo rya mbere ry’ingenzi muri iri somo risobanura iki?',
      'Ni ubuhe buryo butekanye mu gikorwa ngiro?',
      'Ni iyihe ntambwe nziza ikurikira mu gukurikiza uburyo?',
      'Wakora iki niba igisubizo utari witeze kibaye?',
    ],
    safety: 'Koresha circuit y’amasomo ya USB, 3.3V cyangwa 5V igenzuwe n’umuntu mukuru; ntukoreshe amashanyarazi yo mu rugo.',
    safe: 'Koresha circuit itekanye ya USB/3.3V/5V isuzumwe n’umuntu mukuru.',
    unsafe: 'Huza umushinga n’amashanyarazi yo mu rugo.',
    random: 'Hindura insinga umuriro ukiriho.',
    choice: 'Kurikiza amabwiriza y’igikorwa ugenzure igisubizo.',
    choices: ['Kurikiza igikorwa ugenzure igisubizo.', 'Simbuka igerageza ukeke ko bikora.', 'Koresha voltage irenze kugira ngo bikore vuba.'],
    recap: ['Sobanukirwa n’igitekerezo nyamukuru cy’isomo.', 'Koresha amagambo y’ingenzi usobanure uko sisitemu ikora.', 'Gerageza mu mutekano wige ibyo wabonye.'],
  },
  ar: {
    objectives: (title) => [
      `اشرح الفكرة الرئيسية لدرس ${title} بكلماتك.`,
      'اذكر الأجزاء المهمة واشرح وظيفة كل جزء.',
      'اتبع النشاط الآمن واشرح ما لاحظته.',
      'اربط فكرة الدرس بمثال حقيقي لإنترنت الأشياء.',
    ],
    mistakes: [
      ['تغيير أشياء كثيرة في وقت واحد', 'اختبر تغييرًا واحدًا كل مرة وسجّل ما حدث.'],
      ['تخمين معنى القراءة', 'تحقق من الاسم والوحدة ودليل المستشعر أولًا.'],
      ['توصيل الأجزاء والطاقة تعمل', 'افصل USB أولًا واطلب من شخص بالغ فحص الدائرة.'],
    ],
    questions: [
      'أي اختيار يصف الفكرة الرئيسية للدرس بشكل أفضل؟',
      'ما معنى المصطلح الأساسي الأول في هذا الدرس؟',
      'ما الطريقة الأكثر أمانًا للنشاط العملي؟',
      'ما الخطوة التالية الجيدة عند اتباع الطريقة؟',
      'ماذا تفعل إذا كانت النتيجة غير متوقعة؟',
    ],
    safety: 'استخدم دوائر تعليمية آمنة بجهد USB أو 3.3V أو 5V يفحصها شخص بالغ؛ لا تستخدم كهرباء المنزل.',
    safe: 'استخدم دائرة آمنة بجهد USB/3.3V/5V يفحصها شخص بالغ.',
    unsafe: 'صِل المشروع بكهرباء المنزل.',
    random: 'غيّر الأسلاك والطاقة موصولة.',
    choice: 'اتبع تعليمات النشاط وافحص النتيجة.',
    choices: ['اتبع النشاط وافحص النتيجة.', 'تجاوز الاختبار وخمّن أنه يعمل.', 'استخدم جهدًا أعلى ليعمل بسرعة.'],
    recap: ['افهم الفكرة الرئيسية للدرس.', 'استخدم الكلمات المهمة لشرح عمل النظام.', 'اختبر بأمان وتعلم مما تلاحظه.'],
  },
}

export function buildLesson(source) {
  const lesson = { id: source.id, moduleId: source.moduleId }

  for (const language of LANGUAGES) {
    const text = words[language]
    const terms = source.technicalTerms.map(({ term, definition }) => ({
      term: localized(term, language),
      definition: localized(definition, language),
    }))
    const steps = source.detailedSteps.map(({ stepTitle, explanation }) => ({
      stepTitle: localized(stepTitle, language),
      explanation: localized(explanation, language),
    }))
    const activitySource = source.practicalActivity
    const activity = {
      title: localized(activitySource.title, language),
      hardwareSteps: [localized(activitySource.parts, language), localized(activitySource.hardwareAction, language), text.safety],
      wokwiSteps: [localized(activitySource.wokwiAction, language)],
      expectedResult: localized(activitySource.expectedResult, language),
      checklistItems: [
        localized(activitySource.parts, language),
        localized(activitySource.hardwareAction, language),
        localized(activitySource.wokwiAction, language),
        localized(activitySource.expectedResult, language),
      ],
    }

    lesson[language] = {
      title: localized(source.title, language),
      learningObjectives: text.objectives(localized(source.title, language)),
      simpleIntroduction: localized(source.introduction, language),
      everydayExample: {
        title: localized(source.everydayExample.title, language),
        description: localized(source.everydayExample.description, language),
      },
      detailedSteps: steps,
      technicalTerms: terms,
      practicalExamples: source.practicalExamples.map(({ title, description }) => ({
        title: localized(title, language),
        description: localized(description, language),
      })),
      visualExplanation: Object.fromEntries(
        Object.entries(source.visualExplanation).map(([key, value]) => [key, localized(value, language)]),
      ),
      practicalActivity: activity,
      realWorldApplication: source.realWorldApplication.map(({ sector, example }) => ({
        sector: localized(sector, language),
        example: localized(example, language),
      })),
      commonMistakes: text.mistakes.map(([mistake, fix]) => ({ mistake, fix })),
      knowledgeCheck: [
        {
          question: text.questions[0],
          options: [
            localized(source.introduction, language),
            localized(source.homeworkChallenge.hint, language),
            text.safety,
          ],
          correctIndex: 0,
          explanation: localized(source.introduction, language),
        },
        {
          question: text.questions[1],
          options: [
            terms[0]?.definition || '',
            terms[1]?.definition || text.safety,
            terms[2]?.definition || localized(source.homeworkChallenge.hint, language),
          ],
          correctIndex: 0,
          explanation: terms[0]?.definition || '',
        },
        {
          question: text.questions[2],
          options: [text.unsafe, text.random, text.safe],
          correctIndex: 2,
          explanation: text.safety,
        },
        {
          question: text.questions[3],
          options: [
            steps[0]?.explanation || '',
            localized(source.practicalActivity.wokwiAction, language),
            localized(source.homeworkChallenge.task, language),
          ],
          correctIndex: 1,
          explanation: localized(source.practicalActivity.wokwiAction, language),
        },
        {
          question: text.questions[4],
          options: [text.choices[0], text.choices[1], text.choices[2]],
          correctIndex: 0,
          explanation: text.choice,
        },
      ],
      lessonSummary: [
        localized(source.introduction, language),
        ...text.recap.slice(1, 3),
      ],
      homeworkChallenge: {
        title: localized(source.homeworkChallenge.title, language),
        task: localized(source.homeworkChallenge.task, language),
        hint: localized(source.homeworkChallenge.hint, language),
      },
    }
  }

  return lesson
}
