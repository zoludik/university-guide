const FILTER_CATEGORIES = [
  'IT / Программирование',
  'Искусственный интеллект',
  'Кибербезопасность',
  'Data Science',
  'Инженерия',
  'Машиностроение',
  'Робототехника',
  'Архитектура',
  'Строительство',
  'Медицина',
  'Биотехнологии',
  'Фармацевтика',
  'Психология',
  'Экономика',
  'Финансы',
  'Бизнес и менеджмент',
  'Маркетинг',
  'Международные отношения',
  'Юриспруденция',
  'Журналистика',
  'Дизайн',
  'Искусство',
  'Лингвистика',
  'Туризм и гостиничный бизнес',
  'Экология 🌍'
];

const DIRECTION_ALIASES = {
  'IT / Программирование': ['it', 'айти', 'программирование', 'разработка', 'software engineering'],
  'Искусственный интеллект': ['ии', 'ai', 'artificial intelligence'],
  'Кибербезопасность': ['иб', 'информационная безопасность', 'cybersecurity'],
  'Data Science': ['data science', 'дата сайнс', 'аналитика данных', 'big data'],
  Инженерия: ['engineering', 'инженерное дело'],
  Машиностроение: ['mechanical engineering'],
  Робототехника: ['robotics'],
  Архитектура: ['architecture'],
  Строительство: ['civil engineering'],
  Медицина: ['мед', 'медецин', 'medical'],
  Биотехнологии: ['biotechnology'],
  Фармацевтика: ['pharmacy'],
  Психология: ['psychology'],
  Экономика: ['economics'],
  Финансы: ['finance'],
  'Бизнес и менеджмент': ['бизнес', 'менеджмент', 'business', 'business management'],
  Маркетинг: ['marketing'],
  'Международные отношения': ['international relations'],
  Юриспруденция: ['право', 'law'],
  Журналистика: ['journalism'],
  Дизайн: ['design'],
  Искусство: ['art'],
  Лингвистика: ['linguistics'],
  'Туризм и гостиничный бизнес': ['туризм', 'гостиничный бизнес', 'hospitality', 'tourism'],
  'Экология 🌍': ['экология', 'ecology']
};

const universities = [
  {
    name: 'Технический университет цифровых технологий',
    image:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    description: 'Современный вуз с акцентом на программирование, аналитику данных и кибербезопасность.',
    faculties: ['Информатика', 'Искусственный интеллект', 'Кибербезопасность'],
    phone: '+7 (495) 100-10-10',
    website: 'https://example.com/it-university',
    directions: ['IT', 'Инженерия'],
    details:
      'Дополнительно: лаборатории робототехники, стажировки в IT-компаниях и проектное обучение с первого курса.'
  },
  {
    name: 'Медицинская академия здоровья',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    description: 'Классическое медицинское образование с практикой в клиниках-партнёрах.',
    faculties: ['Лечебное дело', 'Педиатрия', 'Стоматология'],
    phone: '+7 (812) 200-20-20',
    website: 'https://example.com/medical-academy',
    directions: ['Медицина'],
    details:
      'Дополнительно: собственный симуляционный центр, международные обмены и научные кружки по биомедицине.'
  },
  {
    name: 'Бизнес-школа международного менеджмента',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    description: 'Подготовка специалистов по финансам, маркетингу и управлению бизнесом.',
    faculties: ['Экономика', 'Менеджмент', 'Маркетинг'],
    phone: '+7 (343) 300-30-30',
    website: 'https://example.com/business-school',
    directions: ['Бизнес', 'Маркетинг', 'Экономика'],
    details:
      'Дополнительно: предпринимательский инкубатор, разборы кейсов реальных компаний и программа двойного диплома.'
  },
  {
    name: 'Инженерный университет инноваций',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    description: 'Сильная инженерная школа в области машиностроения и промышленного дизайна.',
    faculties: ['Мехатроника', 'Электроника', 'Промышленный дизайн'],
    phone: '+7 (351) 400-40-40',
    website: 'https://example.com/engineering-university',
    directions: ['Инженерия', 'IT / Программирование', 'Робототехника'],
    details:
      'Дополнительно: учебный технопарк, практика на производственных предприятиях и курсы по CAD/CAE-системам.'
  },
  {
    name: 'Harvard University',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из самых известных университетов мира.',
    faculties: ['Law', 'Business', 'Medicine'],
    phone: '+1 (617) 495-1000',
    website: 'https://www.harvard.edu',
    directions: ['Юриспруденция', 'Бизнес и менеджмент', 'Медицина'],
    details: 'Дополнительно: мощные исследовательские центры и одна из крупнейших библиотек в мире.'
  },
  {
    name: 'Stanford University',
    image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?auto=format&fit=crop&w=1200&q=80',
    description: 'Легендарный университет рядом с Кремниевой долиной.',
    faculties: ['Computer Science', 'Engineering', 'Business'],
    phone: '+1 (650) 723-2300',
    website: 'https://www.stanford.edu',
    directions: ['IT', 'Инженерия', 'Бизнес и менеджмент'],
    details: 'Дополнительно: один из центров мировых технологических стартапов.'
  },
  {
    name: 'MIT',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    description: 'Ведущий технологический университет мира.',
    faculties: ['Computer Science', 'Engineering', 'Physics'],
    phone: '+1 (617) 253-1000',
    website: 'https://web.mit.edu',
    directions: ['IT', 'Искусственный интеллект', 'Инженерия'],
    details: 'Дополнительно: центр инноваций, робототехники и передовых технологий.'
  },
  {
    name: 'University of Oxford',
    image: 'https://images.unsplash.com/photo-1599842057874-37393e9342df?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из старейших университетов Европы.',
    faculties: ['Politics', 'Economics', 'Philosophy'],
    phone: '+44 1865 270000',
    website: 'https://www.ox.ac.uk',
    directions: ['Экономика', 'Международные отношения', 'Юриспруденция'],
    details: 'Дополнительно: университет с многовековой академической традицией.'
  },
  {
    name: 'University of Cambridge',
    image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из лучших научных центров мира.',
    faculties: ['Mathematics', 'Engineering', 'Physics'],
    phone: '+44 1223 337733',
    website: 'https://www.cam.ac.uk',
    directions: ['Инженерия', 'Data Science', 'Экономика'],
    details: 'Дополнительно: здесь работали многие нобелевские лауреаты.'
  },
  {
    name: 'ETH Zurich',
    image: 'https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из лучших технических университетов Европы.',
    faculties: ['Engineering', 'Architecture', 'Physics'],
    phone: '+41 44 632 11 11',
    website: 'https://ethz.ch',
    directions: ['Инженерия', 'Архитектура', 'Машиностроение'],
    details: 'Дополнительно: здесь учился Альберт Эйнштейн.'
  },
  {
    name: 'National University of Singapore',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    description: 'Ведущий университет Азии.',
    faculties: ['Engineering', 'Computing', 'Business'],
    phone: '+65 6516 6666',
    website: 'https://www.nus.edu.sg',
    directions: ['IT', 'Инженерия', 'Бизнес и менеджмент'],
    details: 'Дополнительно: международный центр инноваций и технологий.'
  },
  {
    name: 'University of Tokyo',
    image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?auto=format&fit=crop&w=1200&q=80',
    description: 'Главный исследовательский университет Японии.',
    faculties: ['Engineering', 'Science', 'Economics'],
    phone: '+81 3-3812-2111',
    website: 'https://www.u-tokyo.ac.jp',
    directions: ['Инженерия', 'Экономика', 'Data Science'],
    details: 'Дополнительно: ведущие научные лаборатории и технологические разработки.'
  },
  {
    name: 'Imperial College London',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
    description: 'Сильный университет в области науки и технологий.',
    faculties: ['Engineering', 'Medicine', 'Science'],
    phone: '+44 20 7589 5111',
    website: 'https://www.imperial.ac.uk',
    directions: ['Инженерия', 'Медицина', 'Биотехнологии'],
    details: 'Дополнительно: один из лучших технических вузов Европы.'
  },
  {
    name: 'University of Toronto',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из крупнейших университетов Канады.',
    faculties: ['Engineering', 'Medicine', 'Business'],
    phone: '+1 (416) 978-2011',
    website: 'https://www.utoronto.ca',
    directions: ['Инженерия', 'Медицина', 'Бизнес и менеджмент'],
    details: 'Дополнительно: сильные научные программы и международные исследования.'
  },
  {
    name: 'University of Melbourne',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из ведущих университетов Австралии.',
    faculties: ['Medicine', 'Business', 'Arts'],
    phone: '+61 3 9035 5511',
    website: 'https://www.unimelb.edu.au',
    directions: ['Медицина', 'Экономика', 'Искусство'],
    details: 'Дополнительно: престижные международные программы.'
  },
  {
    name: 'University of California Berkeley',
    image: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из лучших исследовательских университетов США.',
    faculties: ['Engineering', 'Computer Science', 'Economics'],
    phone: '+1 (510) 642-6000',
    website: 'https://www.berkeley.edu',
    directions: ['IT', 'Data Science', 'Экономика'],
    details: 'Дополнительно: центр инноваций и научных открытий.'
  },
  {
    name: 'Seoul National University',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    description: 'Главный университет Южной Кореи.',
    faculties: ['Engineering', 'Medicine', 'Economics'],
    phone: '+82 2-880-5114',
    website: 'https://www.snu.ac.kr',
    directions: ['Инженерия', 'Медицина', 'Экономика'],
    details: 'Дополнительно: ведущие исследовательские лаборатории Азии.'
  },
  {
    name: 'Tsinghua University',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    description: 'Лучший технический университет Китая.',
    faculties: ['Engineering', 'Computer Science', 'Architecture'],
    phone: '+86 10 6278 2014',
    website: 'https://www.tsinghua.edu.cn',
    directions: ['Инженерия', 'Архитектура', 'IT'],
    details: 'Дополнительно: один из мировых центров технологий.'
  },
  {
    name: 'Peking University',
    image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из старейших университетов Китая.',
    faculties: ['Economics', 'Law', 'International Relations'],
    phone: '+86 10 6275 1234',
    website: 'https://www.pku.edu.cn',
    directions: ['Экономика', 'Юриспруденция', 'Международные отношения'],
    details: 'Дополнительно: сильные гуманитарные и социальные науки.'
  },
  {
    name: 'Sorbonne University',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    description: 'Исторический университет Франции.',
    faculties: ['Arts', 'Humanities', 'Science'],
    phone: '+33 1 40 46 22 11',
    website: 'https://www.sorbonne-universite.fr',
    directions: ['Искусство', 'Лингвистика', 'Экология'],
    details: 'Дополнительно: знаменитая европейская академическая традиция.'
  },
  {
    name: 'Technical University of Munich',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из лучших технических университетов Германии.',
    faculties: ['Engineering', 'Computer Science', 'Architecture'],
    phone: '+49 89 289 01',
    website: 'https://www.tum.de',
    directions: ['Инженерия', 'IT', 'Машиностроение'],
    details: 'Дополнительно: известен исследованиями в технологиях и робототехнике.'
  },
  {
    name: 'University of Amsterdam',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    description: 'Крупный университет Нидерландов.',
    faculties: ['Economics', 'Psychology', 'Media'],
    phone: '+31 20 525 1400',
    website: 'https://www.uva.nl',
    directions: ['Экономика', 'Психология', 'Журналистика'],
    details: 'Дополнительно: сильные социальные науки и исследования.'
  },
  {
    name: 'University of Copenhagen',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из старейших университетов Европы.',
    faculties: ['Science', 'Medicine', 'Law'],
    phone: '+45 35 32 26 26',
    website: 'https://www.ku.dk',
    directions: ['Экология', 'Медицина', 'Юриспруденция'],
    details: 'Дополнительно: ведущие исследования в области экологии и медицины.'
  },
  {
    name: 'University of Hong Kong',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
    description: 'Один из лучших университетов Азии.',
    faculties: ['Business', 'Engineering', 'Medicine'],
    phone: '+852 2859 2111',
    website: 'https://www.hku.hk',
    directions: ['Бизнес и менеджмент', 'Инженерия', 'Медицина'],
    details: 'Дополнительно: международные программы и современные кампусы.'
  },
  {
  name: 'Межгалактический университет INFINITY',
  image: 'images/infinity.jpg',
  description: 'Лучший университет галактики где быа создана вселенная и АЛАН',
  faculties: ["Доступны все существующие напрвления"],
  phone: '+7 777 025 6506',
  website: 'https://www.uct.ac.za',
  directions: ['Экология','Инженерия','Экономика',"IT"],
  details: 'Дополнительно: Здесь вы сделаете бесконечный двигатель и воскресите Чарли Кирка.'
},
{
  name: 'Carnegie Mellon University',
  image: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших университетов в области технологий.',
  faculties: ['Computer Science','Robotics','AI'],
  phone: '+1 (412) 268-2000',
  website: 'https://www.cmu.edu',
  directions: ['IT','Искусственный интеллект','Робототехника'],
  details: 'Дополнительно: мировой лидер в робототехнике и искусственном интеллекте.'
},

{
  name: 'Georgia Institute of Technology',
  image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  description: 'Сильный инженерный университет США.',
  faculties: ['Engineering','Data Science','Cybersecurity'],
  phone: '+1 (404) 894-2000',
  website: 'https://www.gatech.edu',
  directions: ['Инженерия','Data Science','Кибербезопасность'],
  details: 'Дополнительно: крупный центр инженерных и технологических исследований.'
},

{
  name: 'Politecnico di Milano',
  image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших технических университетов Италии.',
  faculties: ['Architecture','Engineering','Design'],
  phone: '+39 02 2399 1',
  website: 'https://www.polimi.it',
  directions: ['Архитектура','Дизайн','Инженерия'],
  details: 'Дополнительно: мировой центр архитектуры и промышленного дизайна.'
},

{
  name: 'Delft University of Technology',
  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  description: 'Ведущий технический университет Нидерландов.',
  faculties: ['Engineering','Architecture','Robotics'],
  phone: '+31 15 278 9111',
  website: 'https://www.tudelft.nl',
  directions: ['Инженерия','Архитектура','Робототехника'],
  details: 'Дополнительно: известен инновациями в строительстве и технологиях.'
},

{
  name: 'Karolinska Institute',
  image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из ведущих медицинских университетов мира.',
  faculties: ['Medicine','Biomedicine','Pharmacology'],
  phone: '+46 8 524 800 00',
  website: 'https://ki.se',
  directions: ['Медицина','Биотехнологии','Фармацевтика'],
  details: 'Дополнительно: участвует в выборе лауреатов Нобелевской премии по медицине.'
},

{
  name: 'London School of Economics',
  image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших университетов социальных наук.',
  faculties: ['Economics','Finance','Politics'],
  phone: '+44 20 7405 7686',
  website: 'https://www.lse.ac.uk',
  directions: ['Экономика','Финансы','Международные отношения'],
  details: 'Дополнительно: ведущий мировой центр экономических исследований.'
},

{
  name: 'Bocconi University',
  image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших бизнес-университетов Европы.',
  faculties: ['Business','Marketing','Finance'],
  phone: '+39 02 5836 1',
  website: 'https://www.unibocconi.eu',
  directions: ['Бизнес и менеджмент','Маркетинг','Финансы'],
  details: 'Дополнительно: известен программами MBA.'
},

{
  name: 'Sciences Po',
  image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  description: 'Французский университет политических наук.',
  faculties: ['Politics','International Relations','Law'],
  phone: '+33 1 45 49 50 50',
  website: 'https://www.sciencespo.fr',
  directions: ['Международные отношения','Юриспруденция','Экономика'],
  details: 'Дополнительно: известен подготовкой политиков и дипломатов.'
},

{
  name: 'Columbia University',
  image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из ведущих университетов США.',
  faculties: ['Journalism','Law','Business'],
  phone: '+1 (212) 854-1754',
  website: 'https://www.columbia.edu',
  directions: ['Журналистика','Юриспруденция','Бизнес и менеджмент'],
  details: 'Дополнительно: знаменитая школа журналистики.'
},

{
  name: 'Parsons School of Design',
  image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших университетов дизайна.',
  faculties: ['Design','Fashion','Art'],
  phone: '+1 (212) 229-8900',
  website: 'https://www.newschool.edu/parsons',
  directions: ['Дизайн','Искусство','Маркетинг'],
  details: 'Дополнительно: мировой центр креативных индустрий.'
},

{
  name: 'University of the Arts London',
  image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
  description: 'Крупный университет искусства и дизайна.',
  faculties: ['Art','Design','Media'],
  phone: '+44 20 7514 6000',
  website: 'https://www.arts.ac.uk',
  directions: ['Искусство','Дизайн','Журналистика'],
  details: 'Дополнительно: один из центров мировой творческой индустрии.'
},

{
  name: 'University of Vienna',
  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из старейших университетов Европы.',
  faculties: ['Psychology','Linguistics','Law'],
  phone: '+43 1 4277 0',
  website: 'https://www.univie.ac.at',
  directions: ['Психология','Лингвистика','Юриспруденция'],
  details: 'Дополнительно: сильные гуманитарные и социальные науки.'
},

{
  name: 'Heidelberg University',
  image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  description: 'Старейший университет Германии.',
  faculties: ['Medicine','Biology','Philosophy'],
  phone: '+49 6221 54 0',
  website: 'https://www.uni-heidelberg.de',
  directions: ['Медицина','Биотехнологии','Психология'],
  details: 'Дополнительно: известен медицинскими исследованиями.'
},

{
  name: 'University of Queensland',
  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших университетов Австралии.',
  faculties: ['Environmental Science','Engineering','Medicine'],
  phone: '+61 7 3365 1111',
  website: 'https://www.uq.edu.au',
  directions: ['Экология','Инженерия','Медицина'],
  details: 'Дополнительно: ведущие исследования экологии.'
},

{
  name: 'Cornell University',
  image: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из крупнейших университетов США.',
  faculties: ['Engineering','Business','Hospitality'],
  phone: '+1 (607) 254-4636',
  website: 'https://www.cornell.edu',
  directions: ['Инженерия','Бизнес и менеджмент','Туризм и гостиничный бизнес'],
  details: 'Дополнительно: известная школа гостиничного бизнеса.'
},

{
  name: 'University of Hong Kong',
  image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  description: 'Ведущий университет Азии.',
  faculties: ['Law','Business','Engineering'],
  phone: '+852 2859 2111',
  website: 'https://www.hku.hk',
  directions: ['Юриспруденция','Бизнес и менеджмент','Инженерия'],
  details: 'Дополнительно: международные программы обучения.'
},

{
  name: 'University of British Columbia',
  image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  description: 'Один из лучших университетов Канады.',
  faculties: ['Computer Science','Environmental Science','Business'],
  phone: '+1 (604) 822-2211',
  website: 'https://www.ubc.ca',
  directions: ['IT','Экология','Бизнес и менеджмент'],
  details: 'Дополнительно: сильные программы устойчивого развития.'
},

{
  name: 'Arizona State University',
  image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  description: 'Инновационный университет США.',
  faculties: ['Cybersecurity','Engineering','Business'],
  phone: '+1 (480) 965-9011',
  website: 'https://www.asu.edu',
  directions: ['Кибербезопасность','Инженерия','Бизнес и менеджмент'],
  details: 'Дополнительно: лидер инновационных образовательных программ.'
},

{
  name: 'University of Barcelona',
  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  description: 'Крупный университет Испании.',
  faculties: ['Tourism','Business','Languages'],
  phone: '+34 93 402 11 00',
  website: 'https://www.ub.edu',
  directions: ['Туризм и гостиничный бизнес','Лингвистика','Экономика'],
  details: 'Дополнительно: сильные программы международного туризма.'
},

{
  name: 'University of Cape Town',
  image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
  description: 'Лучший университет Африки.',
  faculties: ['Environmental Science','Engineering','Business'],
  phone: '+27 21 650 9111',
  website: 'https://www.uct.ac.za',
  directions: ['Экология','Инженерия','Экономика'],
  details: 'Дополнительно: ведущие исследования природы и климата.'
}
];

const directionFilter = document.querySelector('#directionFilter');
const universitiesList = document.querySelector('#universitiesList');
const emptyState = document.querySelector('#emptyState');
const template = document.querySelector('#universityCardTemplate');

function normalizeDirection(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[🌍]/g, '')
    .replace(/[\s/\\-]+/g, ' ')
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .trim();
}

function buildDirectionLookup() {
  const lookup = new Map();

  FILTER_CATEGORIES.forEach((category) => {
    lookup.set(normalizeDirection(category), category);
  });

  Object.entries(DIRECTION_ALIASES).forEach(([category, aliases]) => {
    aliases.forEach((alias) => {
      lookup.set(normalizeDirection(alias), category);
    });
  });

  return lookup;
}

const directionLookup = buildDirectionLookup();

function resolveDirection(direction) {
  const canonical = directionLookup.get(normalizeDirection(direction));
  if (canonical) return canonical;

  console.warn(`Направление "${direction}" не найдено в категориях фильтра.`);
  return null;
}

function universityCategories(university) {
  return [...new Set(university.directions.map(resolveDirection).filter(Boolean))];
}

function populateFilter() {
  FILTER_CATEGORIES.forEach((direction) => {
    const option = document.createElement('option');
    option.value = direction;
    option.textContent = direction;
    directionFilter.append(option);
  });
}

function createCard(university, index = 0) {
  const card = template.content.cloneNode(true);
  const article = card.querySelector('.card');
  article.classList.add('card--animated');
  article.style.setProperty('--stagger-index', String(index));

  const image = card.querySelector('.card__image');
  image.src = university.image;
  image.alt = `Фото: ${university.name}`;

  card.querySelector('.card__title').textContent = university.name;
  card.querySelector('.card__description').textContent = university.description;
  card.querySelector('.card__faculties').textContent = university.faculties.join(', ');

  const phoneLink = card.querySelector('.card__phone');
  phoneLink.textContent = university.phone;
  phoneLink.href = `tel:${university.phone.replace(/[^+\d]/g, '')}`;

  const siteLink = card.querySelector('.card__site');
  siteLink.href = university.website;

  const detailsBlock = card.querySelector('.card__details');
  detailsBlock.textContent = university.details;

  const detailsBtn = card.querySelector('.card__details-btn');
  detailsBtn.addEventListener('click', () => {
    const isHidden = detailsBlock.classList.toggle('hidden');
    detailsBtn.textContent = isHidden ? 'Подробнее' : 'Скрыть';
  });

  return card;
}

function renderUniversities(selectedDirection = 'all') {
  universitiesList.innerHTML = '';

  const filtered =
    selectedDirection === 'all'
      ? universities
      : universities.filter((uni) => universityCategories(uni).includes(selectedDirection));

  filtered.forEach((uni, index) => {
    universitiesList.append(createCard(uni, index));
  });

  emptyState.classList.toggle('hidden', filtered.length > 0);
}

directionFilter.addEventListener('change', (event) => {
  renderUniversities(event.target.value);
});

populateFilter();
renderUniversities();
