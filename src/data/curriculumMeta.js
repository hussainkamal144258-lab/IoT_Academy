const text = (en, rw, ar) => ({ en, rw, ar })
const topics = (...items) => items.map(([en, rw, ar]) => text(en, rw, ar))

const lesson = (id, moduleId, title, summary, lessonTopics, projectTitle) => ({
  id,
  moduleId,
  title,
  summary,
  topics: lessonTopics,
  projectTitle,
  hasHardware: true,
  hasWokwi: true,
})

export const MODULES_META = [
  {
    id: 1,
    number: 1,
    iconName: 'Lightbulb',
    title: text(
      'Introduction to IoT and Electronics',
      'Intangiriro kuri IoT na elegitoroniki',
      'مقدمة إلى إنترنت الأشياء والإلكترونيات',
    ),
    description: text(
      'Discover connected devices, electricity, simple parts, and the ideas behind IoT.',
      'Menya ibikoresho bihuzwa, amashanyarazi, ibice byoroshye, n’ibitekerezo bya IoT.',
      'اكتشف الأجهزة المتصلة والكهرباء والقطع البسيطة والأفكار الأساسية لإنترنت الأشياء.',
    ),
    durationDays: 18,
    lessons: [
      lesson(
        1, 1,
        text('What Is the Internet of Things (IoT)?', 'Internet y’Ibintu (IoT) ni iki?', 'ما إنترنت الأشياء (IoT)؟'),
        text(
          'See how everyday objects use sensors and the internet to collect and share data. You will draw how the parts of a simple IoT system work together.',
          'Reba uko ibikoresho bisanzwe bikoresha ibipima na interineti mu gukusanya no gusangiza amakuru. Uzashushanya uko ibice bya sisitemu yoroshye ya IoT bikorana.',
          'تعرّف كيف تستخدم الأشياء اليومية المستشعرات والإنترنت لجمع البيانات ومشاركتها، ثم ارسم مخططًا بسيطًا لنظام إنترنت الأشياء.',
        ),
        topics(
          ['Smart homes', 'Inzu zifite ubwenge', 'المنازل الذكية'],
          ['Smart farming', 'Ubuhinzi bwifashisha ikoranabuhanga', 'الزراعة الذكية'],
          ['Smart cities', 'Imijyi ifite ubwenge', 'المدن الذكية'],
          ['Sensors', 'Ibipima (Sensors)', 'المستشعرات (Sensors)'],
          ['Internet and connected devices', 'Interineti n’ibikoresho bihuzwa', 'الإنترنت والأجهزة المتصلة'],
          ['Data', 'Amakuru (Data)', 'البيانات (Data)'],
        ),
        text('Draw an IoT system diagram', 'Shushanya uko sisitemu ya IoT ikora', 'ارسم مخططًا لنظام إنترنت الأشياء'),
      ),
      lesson(
        2, 1,
        text('Understanding Basic Electronics', 'Sobanukirwa iby’ibanze bya elegitoroniki', 'فهم أساسيات الإلكترونيات'),
        text(
          'Learn how electricity moves through a circuit. Explore voltage, current, resistance, safe batteries, and how breadboards and jumper wires help connect parts.',
          'Iga uko amashanyarazi anyura mu muzunguruko. Menya voltage, current na resistance, bateri zikoreshwa neza, n’uko breadboard n’insinga zihuzwa bifasha guhuza ibice.',
          'تعلّم كيف تتحرك الكهرباء في الدارة. تعرّف إلى الجهد (Voltage) والتيار (Current) والمقاومة (Resistance)، والبطاريات الآمنة ولوحة التجارب وأسلاك التوصيل.',
        ),
        topics(
          ['Electricity', 'Amashanyarazi', 'الكهرباء'],
          ['Voltage, current, and resistance', 'Voltage, current na resistance', 'الجهد والتيار والمقاومة'],
          ['Conductors and insulators', 'Ibinyuza amashanyarazi n’ibitayanyuza', 'المواد الموصلة والعازلة'],
          ['Batteries', 'Bateri', 'البطاريات'],
          ['Breadboards', 'Breadboard (ikibaho cyo kugeragerezaho)', 'لوحة التجارب (Breadboard)'],
          ['Jumper wires', 'Insinga zihuzwa', 'أسلاك التوصيل'],
        ),
        text('Build a safe battery-and-LED circuit', 'Kora umuzunguruko utekanye wa bateri na LED', 'ابنِ دارة آمنة ببطارية ومصباح LED'),
      ),
      lesson(
        3, 1,
        text('Electronic Components and Circuit Building', 'Ibice bya elegitoroniki no gukora imizunguruko', 'المكوّنات الإلكترونية وبناء الدوائر'),
        text(
          'Meet common circuit parts and learn how to connect them safely. Put together your first LED circuit and see how a resistor protects the LED.',
          'Menya ibice bisanzwe bigize umuzunguruko n’uko bihuzwa mu mutekano. Kora umuzunguruko wawe wa mbere wa LED, urebe uko resistor iyirinda.',
          'تعرّف إلى قطع الدوائر الشائعة وكيفية توصيلها بأمان. ابنِ أول دارة LED لك واكتشف كيف تحميها المقاومة.',
        ),
        topics(
          ['LEDs', 'Amatara mato ya LED', 'مصابيح LED'],
          ['Resistors', 'Resistor (igabanya amashanyarazi)', 'المقاومات (Resistors)'],
          ['Buttons and buzzers', 'Utubuto na buzzer', 'الأزرار والطنّان (Buzzer)'],
          ['Potentiometers', 'Potentiometer (akaziga ko kugenzura)', 'مقياس الجهد (Potentiometer)'],
          ['Circuit connections', 'Uko ibice by’umuzunguruko bihuzwa', 'توصيلات الدارة'],
          ['Breadboard practice', 'Kwimenyereza kuri breadboard', 'التدرّب على لوحة التجارب'],
        ),
        text('Build your first LED circuit', 'Kora umuzunguruko wawe wa mbere wa LED', 'ابنِ أول دارة LED لك'),
      ),
      lesson(
        4, 1,
        text('Introduction to Programming for IoT', 'Intangiriro kuri porogaramu za IoT', 'مقدمة إلى البرمجة لإنترنت الأشياء'),
        text(
          'Learn how instructions tell a device what to do. Try variables, data types, choices, loops, and functions, then see how an Arduino-style program is organized.',
          'Iga uko amabwiriza abwira igikoresho icyo gukora. Gerageza variables, data types, conditions, loops na functions, urebe uko porogaramu imeze nka Arduino itegurwa.',
          'تعلّم كيف تخبر التعليمات الجهاز بما يفعله. جرّب المتغيرات وأنواع البيانات والشروط والحلقات والدوال، ثم تعرّف إلى شكل برنامج Arduino.',
        ),
        topics(
          ['Programming and languages', 'Porogaramu n’indimi zo kuyandika', 'البرمجة ولغاتها'],
          ['Variables and data types', 'Variables na data types', 'المتغيرات وأنواع البيانات'],
          ['Conditions', 'Conditions (amabwiriza ahitamo)', 'الشروط (Conditions)'],
          ['Loops', 'Loops (amabwiriza asubiramo)', 'الحلقات التكرارية (Loops)'],
          ['Functions', 'Functions (ibice by’amabwiriza)', 'الدوال (Functions)'],
          ['Arduino-style programming', 'Porogaramu imeze nka Arduino', 'البرمجة بأسلوب Arduino'],
        ),
        text('Write a tiny Arduino-style program', 'Andika porogaramu nto imeze nka Arduino', 'اكتب برنامجًا صغيرًا بأسلوب Arduino'),
      ),
    ],
  },
  {
    id: 2,
    number: 2,
    iconName: 'Cpu',
    title: text(
      'Microcontrollers and Sensors',
      'Mudasobwa nto n’ibipima',
      'المتحكمات الدقيقة والمستشعرات',
    ),
    description: text(
      'Meet the ESP32 and learn how it reads sensors and controls electronic parts.',
      'Menya ESP32 n’uko isoma ibipima ikanagenzura ibice bya elegitoroniki.',
      'تعرّف إلى ESP32 وكيف يقرأ المستشعرات ويتحكم في المكوّنات الإلكترونية.',
    ),
    durationDays: 18,
    lessons: [
      lesson(
        5, 2,
        text('Understanding Microcontrollers', 'Sobanukirwa na microcontroller', 'فهم المتحكمات الدقيقة (Microcontrollers)'),
        text(
          'Compare a microcontroller with a full computer. Learn about Arduino, ESP32, GPIO pins, and safe ways to connect power and USB.',
          'Gereranya microcontroller na mudasobwa isanzwe. Menya Arduino, ESP32, pins za GPIO, n’uko uhuza umuriro na USB mu mutekano.',
          'قارن بين المتحكم الدقيق والحاسوب. تعرّف إلى Arduino وESP32 وأطراف GPIO وطرق توصيل الطاقة وUSB بأمان.',
        ),
        topics(
          ['Microcontroller and computer', 'Microcontroller na mudasobwa', 'المتحكم الدقيق والحاسوب'],
          ['Arduino and ESP32', 'Arduino na ESP32', 'Arduino وESP32'],
          ['ESP32 pins', 'Pins za ESP32', 'أطراف ESP32'],
          ['GPIO', 'GPIO (pins zinjira kandi zisohora amakuru)', 'مداخل ومخارج GPIO'],
          ['Power and USB', 'Umuriro na USB', 'الطاقة وUSB'],
        ),
        text('Label the ESP32 power and GPIO pins', 'Shyira amazina kuri pins za ESP32', 'حدّد أطراف الطاقة وGPIO على لوحة ESP32'),
      ),
      lesson(
        6, 2,
        text('Getting Started with ESP32', 'Tangira gukoresha ESP32', 'ابدأ باستخدام ESP32'),
        text(
          'Set up Arduino IDE, connect the ESP32, choose its board support, and use the code editor. Upload your first program and make an LED blink.',
          'Tegura Arduino IDE, uhuze ESP32, uhitemo board yayo, ukoreshe code editor. Shyiraho porogaramu ya mbere utume LED yaka ikanazima.',
          'جهّز Arduino IDE وصِل لوحة ESP32 واختر دعم اللوحة واستخدم محرر الكود. ارفع أول برنامج واجعل مصباح LED يومض.',
        ),
        topics(
          ['Install Arduino IDE', 'Shyiramo Arduino IDE', 'تثبيت Arduino IDE'],
          ['Connect the ESP32', 'Huza ESP32', 'توصيل ESP32'],
          ['Board support', 'Uko ESP32 ishyigikirwa muri IDE', 'دعم اللوحة'],
          ['Code editor', 'Code editor (ahandikirwa amabwiriza)', 'محرر الكود'],
          ['Upload a program', 'Shyiraho porogaramu', 'رفع البرنامج'],
          ['Blink an LED', 'Tuma LED yaka ikanazima', 'جعل LED يومض'],
        ),
        text('Upload a blinking LED program', 'Shyiraho porogaramu ituma LED yaka ikanazima', 'ارفع برنامجًا يجعل LED يومض'),
      ),
      lesson(
        7, 2,
        text('Understanding Sensors', 'Sobanukirwa n’ibipima (Sensors)', 'فهم المستشعرات (Sensors)'),
        text(
          'A sensor helps a device notice the world. Compare analog and digital readings and explore sensors for temperature, humidity, light, motion, and distance.',
          'Sensor ifasha igikoresho kumenya ibiri kuba. Gereranya ibipimo bya analog na digital, umenye ibipima ubushyuhe, ubuhehere, urumuri, urujya n’uruza n’intera.',
          'يساعد المستشعر الجهاز على ملاحظة ما حوله. قارن بين القراءات التناظرية والرقمية، واكتشف مستشعرات الحرارة والرطوبة والضوء والحركة والمسافة.',
        ),
        topics(
          ['What is a sensor?', 'Sensor ni iki?', 'ما المستشعر؟'],
          ['Analog and digital', 'Analog na digital', 'تناظري ورقمي'],
          ['Temperature and humidity', 'Ubushyuhe n’ubuhehere', 'الحرارة والرطوبة'],
          ['Light and motion', 'Urumuri n’urujya n’uruza', 'الضوء والحركة'],
          ['Ultrasonic distance', 'Igipima intera gikoresha amajwi', 'مستشعر المسافة بالموجات فوق الصوتية'],
        ),
        text('Choose the right sensor for a task', 'Hitamo sensor ikwiye ku murimo runaka', 'اختر المستشعر المناسب لمهمة'),
      ),
      lesson(
        8, 2,
        text('Working with Sensors and ESP32', 'Gukoresha sensors na ESP32', 'العمل بالمستشعرات ولوحة ESP32'),
        text(
          'Connect sensors to ESP32 pins, read their values, and show the readings. Use what you learn to plan a small temperature monitoring system.',
          'Huza sensors kuri pins za ESP32, usome ibipimo byazo, kandi ubyerekane. Koresha ibyo wize utegure sisitemu nto yo gukurikirana ubushyuhe.',
          'صِل المستشعرات بأطراف ESP32 واقرأ قيمها واعرض القراءات. استخدم ما تعلّمته لتصميم نظام صغير لمراقبة الحرارة.',
        ),
        topics(
          ['Connect a sensor to ESP32', 'Huza sensor na ESP32', 'توصيل مستشعر بلوحة ESP32'],
          ['Read sensor values', 'Soma ibipimo bya sensor', 'قراءة قيم المستشعر'],
          ['Display readings', 'Erekana ibipimo', 'عرض القراءات'],
          ['Temperature monitoring', 'Gukurikirana ubushyuhe', 'مراقبة الحرارة'],
        ),
        text('Build a temperature monitoring system', 'Kora sisitemu ikurikirana ubushyuhe', 'ابنِ نظامًا لمراقبة الحرارة'),
      ),
    ],
  },
  {
    id: 3,
    number: 3,
    iconName: 'Wifi',
    title: text(
      'Connectivity and Communication',
      'Guhuza ibikoresho no guhererekanya amakuru',
      'الاتصال وتبادل المعلومات',
    ),
    description: text(
      'Connect devices to Wi-Fi and learn how they send and receive information.',
      'Huza ibikoresho na Wi-Fi, wige uko byohereza kandi bigakira amakuru.',
      'صِل الأجهزة بشبكة Wi-Fi وتعلّم كيف ترسل المعلومات وتستقبلها.',
    ),
    durationDays: 18,
    lessons: [
      lesson(
        9, 3,
        text('Connecting ESP32 to Wi-Fi', 'Huza ESP32 na Wi-Fi', 'توصيل ESP32 بشبكة Wi-Fi'),
        text(
          'Learn how Wi-Fi connects your ESP32 to a network and the internet. Find out what an SSID, password, and IP address are, then plan a simple connection project.',
          'Iga uko Wi-Fi ihuza ESP32 n’urusobe na interineti. Menya SSID, ijambo ry’ibanga na IP address, utegure umushinga wo guhuza igikoresho.',
          'تعلّم كيف تربط Wi-Fi لوحة ESP32 بالشبكة والإنترنت. تعرّف إلى اسم الشبكة (SSID) وكلمة المرور وعنوان IP، ثم خطّط لمشروع اتصال بسيط.',
        ),
        topics(
          ['Wi-Fi and internet', 'Wi-Fi na interineti', 'Wi-Fi والإنترنت'],
          ['SSID and passwords', 'SSID n’amagambo y’ibanga', 'اسم الشبكة وكلمات المرور'],
          ['IP addresses', 'IP address (aderesi y’igikoresho)', 'عناوين IP'],
          ['Connect ESP32 to Wi-Fi', 'Huza ESP32 na Wi-Fi', 'توصيل ESP32 بشبكة Wi-Fi'],
        ),
        text('Connect ESP32 to a Wi-Fi network', 'Huza ESP32 n’urusobe rwa Wi-Fi', 'صِل ESP32 بشبكة Wi-Fi'),
      ),
      lesson(
        10, 3,
        text('Understanding IoT Communication Protocols', 'Sobanukirwa uburyo ibikoresho bya IoT bivugana', 'فهم بروتوكولات اتصال إنترنت الأشياء'),
        text(
          'Learn that protocols are shared rules for sending messages. Explore HTTP and MQTT, clients and servers, and how publishers send messages to topics.',
          'Iga ko protocols ari amategeko ahuriweho yo kohereza ubutumwa. Menya HTTP na MQTT, client na server, n’uko utanga ubutumwa abwohereza ku ngingo.',
          'تعلّم أن بروتوكولات الاتصال هي قواعد مشتركة لإرسال الرسائل. استكشف HTTP وMQTT والعميل والخادم وكيف يرسل الناشر الرسائل إلى الموضوعات.',
        ),
        topics(
          ['Communication protocols', 'Amategeko yo guhererekanya amakuru', 'بروتوكولات الاتصال'],
          ['HTTP and MQTT', 'HTTP na MQTT', 'HTTP وMQTT'],
          ['Client and server', 'Client na server', 'العميل والخادم'],
          ['Publisher and subscriber', 'Uwohereza n’uwakira ubutumwa', 'الناشر والمشترك'],
          ['Topics and messages', 'Ingingo n’ubutumwa', 'الموضوعات والرسائل'],
        ),
        text('Match IoT messages to their topics', 'Huza ubutumwa n’ingingo yabwo', 'طابق رسائل إنترنت الأشياء مع موضوعاتها'),
      ),
      lesson(
        11, 3,
        text('Sending and Receiving IoT Data', 'Kohereza no kwakira amakuru ya IoT', 'إرسال بيانات إنترنت الأشياء واستقبالها'),
        text(
          'Send readings from a sensor and receive a command from another device. Practice simple JSON, HTTP requests, and MQTT messages while planning remote LED control.',
          'Ohereza ibipimo bya sensor, wakire itegeko riturutse ku kindi gikoresho. Imenyereze JSON, HTTP requests na MQTT messages, utegure kugenzura LED uri kure.',
          'أرسل قراءات المستشعر واستقبل أمرًا من جهاز آخر. تدرّب على JSON وطلبات HTTP ورسائل MQTT، وخطّط للتحكم بمصباح LED عن بُعد.',
        ),
        topics(
          ['Send sensor data', 'Ohereza amakuru ava kuri sensor', 'إرسال بيانات المستشعر'],
          ['Receive device commands', 'Akira amabwiriza y’igikoresho', 'استقبال أوامر الأجهزة'],
          ['JSON data', 'Amakuru ya JSON', 'بيانات JSON'],
          ['HTTP requests', 'HTTP requests (ubusabe bwa HTTP)', 'طلبات HTTP'],
          ['MQTT messaging', 'Ubutumwa bwa MQTT', 'رسائل MQTT'],
        ),
        text('Plan a remote LED control system', 'Tegura sisitemu igenzura LED uri kure', 'خطّط لنظام للتحكم بمصباح LED عن بُعد'),
      ),
      lesson(
        12, 3,
        text('IoT Cloud Platforms', 'Imbuga zo kuri cloud za IoT', 'منصات السحابة لإنترنت الأشياء'),
        text(
          'Discover cloud computing and IoT platforms. Learn how to store and view device data from far away, and explore ThingSpeak and Blynk.',
          'Menya cloud computing n’imbuga za IoT. Iga uko wabika kandi ukareba amakuru y’igikoresho uri kure, umenye ThingSpeak na Blynk.',
          'اكتشف الحوسبة السحابية ومنصات إنترنت الأشياء. تعلّم كيف تخزّن بيانات الجهاز وتعرضها عن بُعد، وتعرّف إلى ThingSpeak وBlynk.',
        ),
        topics(
          ['Cloud computing', 'Cloud computing (kubika amakuru kuri interineti)', 'الحوسبة السحابية'],
          ['IoT cloud platforms', 'Imbuga za cloud za IoT', 'منصات سحابية لإنترنت الأشياء'],
          ['Store and view data remotely', 'Bika kandi urebe amakuru uri kure', 'تخزين البيانات وعرضها عن بُعد'],
          ['ThingSpeak and Blynk', 'ThingSpeak na Blynk', 'ThingSpeak وBlynk'],
        ),
        text('Plan a cloud-connected monitoring system', 'Tegura sisitemu ikurikirana amakuru kuri cloud', 'خطّط لنظام مراقبة متصل بالسحابة'),
      ),
    ],
  },
  {
    id: 4,
    number: 4,
    iconName: 'House',
    title: text(
      'IoT Applications and Projects',
      'Uko IoT ikoreshwa n’imishinga',
      'تطبيقات إنترنت الأشياء والمشاريع',
    ),
    description: text(
      'Explore useful IoT ideas for homes, farms, health, and the places where people live.',
      'Menya ibitekerezo bya IoT bifasha mu ngo, mu buhinzi, mu buzima no mu mijyi.',
      'استكشف أفكار إنترنت الأشياء المفيدة للمنازل والمزارع والصحة والأماكن التي يعيش فيها الناس.',
    ),
    durationDays: 18,
    lessons: [
      lesson(
        13, 4,
        text('Creating IoT Dashboards', 'Kora dashboard ya IoT', 'إنشاء لوحات متابعة إنترنت الأشياء'),
        text(
          'A dashboard puts useful information on one screen. Learn how sensor values, charts, and graphs help with live monitoring and remote control.',
          'Dashboard ishyira amakuru y’ingirakamaro ku rupapuro rumwe. Iga uko ibipimo, charts na graphs bifasha gukurikirana no kugenzura igikoresho uri kure.',
          'تجمع لوحة المتابعة المعلومات المهمة في شاشة واحدة. تعلّم كيف تساعد قيم المستشعرات والرسوم البيانية في المراقبة المباشرة والتحكم عن بُعد.',
        ),
        topics(
          ['Dashboards', 'Dashboard (aho urebera amakuru)', 'لوحات المتابعة (Dashboards)'],
          ['Sensor values', 'Ibipimo bya sensor', 'قيم المستشعرات'],
          ['Charts and graphs', 'Charts na graphs (imbonerahamwe n’imirongo)', 'المخططات والرسوم البيانية'],
          ['Real-time monitoring', 'Gukurikirana ibiba ako kanya', 'المراقبة المباشرة'],
          ['Remote control', 'Kugenzura uri kure', 'التحكم عن بُعد'],
        ),
        text('Build a simple IoT dashboard', 'Kora dashboard yoroshye ya IoT', 'أنشئ لوحة متابعة بسيطة لإنترنت الأشياء'),
      ),
      lesson(
        14, 4,
        text('Smart Home Automation', 'Gukoresha IoT mu rugo', 'أتمتة المنزل الذكي'),
        text(
          'See how home automation can turn lights on, watch temperature, or notice movement. Explore how people can control home devices from nearby or far away.',
          'Reba uko ibikoresho byo mu rugo byakora byikora: gucana amatara, gukurikirana ubushyuhe cyangwa kumenya urujya n’uruza. Iga uko ubigenzura hafi cyangwa uri kure.',
          'اكتشف كيف تشغّل أتمتة المنزل الأضواء وتراقب الحرارة والحركة، وكيف يمكن التحكم بالأجهزة من قرب أو عن بُعد.',
        ),
        topics(
          ['Home automation', 'Ibikoresho byo mu rugo bikora byikora', 'أتمتة المنزل'],
          ['Smart lights', 'Amatara y’ubwenge', 'الأضواء الذكية'],
          ['Temperature monitoring', 'Gukurikirana ubushyuhe', 'مراقبة الحرارة'],
          ['Motion detection', 'Kumenya urujya n’uruza', 'اكتشاف الحركة'],
          ['Remote control', 'Kugenzura uri kure', 'التحكم عن بُعد'],
        ),
        text('Plan a smart lighting project', 'Tegura umushinga w’amatara y’ubwenge', 'خطّط لمشروع إضاءة ذكية'),
      ),
      lesson(
        15, 4,
        text('IoT in Agriculture', 'IoT mu buhinzi', 'إنترنت الأشياء في الزراعة'),
        text(
          'Learn how smart farming can help plants grow. Use soil moisture readings to decide when to water and think about how automatic irrigation can save water.',
          'Iga uko ubuhinzi bwifashisha ikoranabuhanga bwafasha ibimera gukura. Koresha ibipimo by’ubuhehere bw’ubutaka umenye igihe cyo kuvomera, uzirikane no kuzigama amazi.',
          'تعلّم كيف تساعد الزراعة الذكية النباتات على النمو. استخدم قياس رطوبة التربة لمعرفة وقت الري، وفكّر في توفير الماء بالري التلقائي.',
        ),
        topics(
          ['Smart farming', 'Ubuhinzi bwifashisha ikoranabuhanga', 'الزراعة الذكية'],
          ['Soil moisture sensors', 'Ibipima ubuhehere bw’ubutaka', 'مستشعرات رطوبة التربة'],
          ['Automatic irrigation', 'Kuvomera byikora', 'الري التلقائي'],
          ['Water management', 'Gucunga amazi', 'إدارة المياه'],
          ['Plant watering system', 'Sisitemu yo kuvomera ibimera', 'نظام ري النباتات'],
        ),
        text('Plan a smart plant watering system', 'Tegura sisitemu y’ubwenge ivomera ibimera', 'خطّط لنظام ذكي لري النباتات'),
      ),
      lesson(
        16, 4,
        text('IoT in Healthcare and Smart Cities', 'IoT mu buzima no mu mijyi ifite ubwenge', 'إنترنت الأشياء في الرعاية الصحية والمدن الذكية'),
        text(
          'Explore how wearable devices and sensors can watch health and the environment. Learn how smart traffic and air or water quality checks can help communities.',
          'Menya uko ibikoresho byambarwa n’ibipima byakurikirana ubuzima n’ibidukikije. Iga uko kugenzura imodoka, umwuka n’amazi byafasha abaturage.',
          'استكشف كيف تراقب الأجهزة القابلة للارتداء والمستشعرات الصحة والبيئة. تعرّف كيف تساعد إدارة المرور وفحص جودة الهواء والماء المجتمع.',
        ),
        topics(
          ['Wearable devices', 'Ibikoresho byambarwa', 'الأجهزة القابلة للارتداء'],
          ['Environmental monitoring', 'Gukurikirana ibidukikije', 'مراقبة البيئة'],
          ['Smart traffic', 'Gucunga imodoka mu buryo bw’ubwenge', 'إدارة المرور الذكية'],
          ['Air quality', 'Ubwiza bw’umwuka', 'جودة الهواء'],
          ['Water quality', 'Ubwiza bw’amazi', 'جودة المياه'],
        ),
        text('Sketch a sensor idea for a smart city', 'Shushanya igitekerezo cya sensor yafasha umujyi', 'ارسم فكرة مستشعر لمدينة ذكية'),
      ),
    ],
  },
  {
    id: 5,
    number: 5,
    iconName: 'ShieldCheck',
    title: text(
      'Security, Data and Final Project',
      'Umutekano, amakuru n’umushinga wa nyuma',
      'الأمان والبيانات والمشروع الختامي',
    ),
    description: text(
      'Learn to protect devices and data, solve common problems, and bring your skills together in a final project.',
      'Iga kurinda ibikoresho n’amakuru, gukemura ibibazo bisanzwe, no guhuza ubumenyi mu mushinga wa nyuma.',
      'تعلّم حماية الأجهزة والبيانات وحل المشكلات الشائعة، ثم اجمع مهاراتك في مشروع ختامي.',
    ),
    durationDays: 18,
    lessons: [
      lesson(
        17, 5,
        text('IoT Security and Privacy', 'Umutekano n’ibanga muri IoT', 'الأمان والخصوصية في إنترنت الأشياء'),
        text(
          'Find out why device security matters. Practice strong passwords and safer Wi-Fi, and learn to keep personal information private and notice common risks.',
          'Menya impamvu umutekano w’ibikoresho ari ingenzi. Iga gukoresha amagambo y’ibanga akomeye na Wi-Fi itekanye, kurinda amakuru bwite no kumenya ibyago bisanzwe.',
          'اكتشف أهمية أمان الأجهزة. تعلّم استخدام كلمات مرور قوية وشبكة Wi-Fi آمنة، وحماية المعلومات الخاصة والانتباه إلى المخاطر الشائعة.',
        ),
        topics(
          ['Why security matters', 'Impamvu umutekano ari ingenzi', 'أهمية الأمان'],
          ['Password protection', 'Kurinda ukoresheje ijambo ry’ibanga', 'الحماية بكلمة المرور'],
          ['Secure Wi-Fi', 'Wi-Fi itekanye', 'شبكة Wi-Fi آمنة'],
          ['Data privacy', 'Ibanga ry’amakuru', 'خصوصية البيانات'],
          ['Common risks and good habits', 'Ibyago bisanzwe n’ingeso nziza', 'المخاطر الشائعة والممارسات الجيدة'],
        ),
        text('Make a safe-device checklist', 'Kora urutonde rwo kugenzura umutekano w’igikoresho', 'أنشئ قائمة للتحقق من أمان الجهاز'),
      ),
      lesson(
        18, 5,
        text('Understanding IoT Data', 'Sobanukirwa amakuru ya IoT', 'فهم بيانات إنترنت الأشياء'),
        text(
          'Learn what data is and how devices collect and store sensor readings. Look at values, simple comparisons, charts, and trends to understand what the data shows.',
          'Menya amakuru icyo ari cyo n’uko ibikoresho bikusanya kandi bikabika ibipimo bya sensors. Reba values, igereranya ryoroshye, charts na trends umenye icyo amakuru agaragaza.',
          'تعلّم معنى البيانات وكيف تجمع الأجهزة قراءات المستشعرات وتخزّنها. افهم القيم والمقارنات البسيطة والمخططات والاتجاهات.',
        ),
        topics(
          ['What is data?', 'Amakuru ni iki?', 'ما البيانات؟'],
          ['Collect and store readings', 'Kusanya kandi ubike ibipimo', 'جمع القراءات وتخزينها'],
          ['Data values', 'Values z’amakuru', 'قيم البيانات'],
          ['Simple data analysis', 'Gusuzuma amakuru mu buryo bworoshye', 'تحليل البيانات ببساطة'],
          ['Charts and trends', 'Charts na trends (uko ibipimo bihinduka)', 'المخططات والاتجاهات'],
        ),
        text('Read a simple sensor chart', 'Soma chart yoroshye y’ibipimo bya sensor', 'اقرأ مخططًا بسيطًا لقراءات مستشعر'),
      ),
      lesson(
        19, 5,
        text('Troubleshooting and Building Complete IoT Systems', 'Gushaka no gukemura ibibazo no kubaka sisitemu ya IoT yuzuye', 'استكشاف الأخطاء وبناء أنظمة إنترنت الأشياء الكاملة'),
        text(
          'Practice a calm, step-by-step way to find problems. Check circuit connections, debug code, fix Wi-Fi issues, read error messages, and test hardware safely.',
          'Iga uburyo butuje bwo gushaka ibibazo intambwe ku yindi. Reba uko umuzunguruko uhujwe, kosora code, kemura ibibazo bya Wi-Fi, soma ubutumwa bw’amakosa, ugerageze hardware mu mutekano.',
          'تدرّب على البحث عن المشكلات بهدوء وخطوةً خطوة. افحص توصيلات الدارة وصحّح الكود ومشكلات Wi-Fi واقرأ رسائل الخطأ واختبر الأجهزة بأمان.',
        ),
        topics(
          ['Find circuit problems', 'Shaka ibibazo mu muzunguruko', 'اكتشاف مشكلات الدارة'],
          ['Debug code', 'Shaka kandi ukosore amakosa muri code', 'تصحيح أخطاء الكود'],
          ['Fix Wi-Fi issues', 'Kosora ibibazo bya Wi-Fi', 'حل مشكلات Wi-Fi'],
          ['Read error messages', 'Soma ubutumwa bw’amakosa', 'قراءة رسائل الخطأ'],
          ['Test hardware safely', 'Gerageza hardware mu mutekano', 'اختبار الأجهزة بأمان'],
        ),
        text('Use a checklist to test an IoT system', 'Koresha urutonde ugenzure sisitemu ya IoT', 'استخدم قائمة لفحص نظام إنترنت الأشياء'),
      ),
      lesson(
        20, 5,
        text('Final Capstone Project — Smart Plant Monitoring and Automatic Watering System', 'Umushinga wa nyuma — sisitemu y’ubwenge ikurikirana ibimera ikabivomera byikora', 'المشروع الختامي — نظام ذكي لمراقبة النباتات وريّها تلقائيًا'),
        text(
          'Bring your skills together in a smart plant system. Plan how soil moisture, Wi-Fi, and a dashboard work together with a safe automatic water-pump control. You may also choose an alternative project.',
          'Huza ubumenyi bwawe mu sisitemu y’ubwenge y’ibimera. Tegura uko ubuhehere bw’ubutaka, Wi-Fi na dashboard bikorana no kugenzura pompe y’amazi mu mutekano. Ushobora no guhitamo undi mushinga.',
          'اجمع مهاراتك في نظام ذكي للنباتات. خطّط لعمل رطوبة التربة وWi-Fi ولوحة المتابعة مع التحكم الآمن بمضخة الماء تلقائيًا. ويمكنك اختيار مشروع بديل أيضًا.',
        ),
        topics(
          ['Soil moisture', 'Ubuhehere bw’ubutaka', 'رطوبة التربة'],
          ['Wi-Fi connection', 'Guhuza na Wi-Fi', 'الاتصال بشبكة Wi-Fi'],
          ['IoT dashboard', 'Dashboard ya IoT', 'لوحة متابعة إنترنت الأشياء'],
          ['Automatic water-pump control', 'Kugenzura pompe y’amazi byikora', 'التحكم التلقائي بمضخة الماء'],
          ['Alternative project ideas', 'Ibindi bitekerezo by’imishinga', 'أفكار مشاريع بديلة'],
        ),
        text('Build a smart plant monitoring and automatic watering system', 'Kora sisitemu y’ubwenge ikurikirana ibimera ikanabivomera', 'ابنِ نظامًا ذكيًا لمراقبة النباتات وريّها تلقائيًا'),
      ),
    ],
  },
]

export default MODULES_META
