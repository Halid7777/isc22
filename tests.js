// Вопросы и варианты ответов взяты из исходных файлов без изменений.
// Поле correct: true — отмечен правильный ответ в файле.
const TESTS = [
 {
  "id": "test1",
  "title": "Тест 1 — Охрана труда и строительные работы",
  "source": "1 вариант",
  "questions": [
   {
    "question": "Основная цель охраны труда:",
    "options": [
     {
      "text": "Повышение производительности",
      "correct": false
     },
     {
      "text": "Улучшение условий труда работников",
      "correct": true
     },
     {
      "text": "Увеличение зарплаты",
      "correct": false
     },
     {
      "text": "Сокращение рабочего времени",
      "correct": false
     },
     {
      "text": "Украшение рабочего места",
      "correct": false
     }
    ],
    "num": 1
   },
   {
    "question": "Понятие охраны труда включает:",
    "options": [
     {
      "text": "Только порядок рабочего времени",
      "correct": false
     },
     {
      "text": "Гигиену труда и меры безопасности",
      "correct": true
     },
     {
      "text": "Порядок выплаты зарплаты",
      "correct": false
     },
     {
      "text": "График отдыха",
      "correct": false
     },
     {
      "text": "Правила учреждения",
      "correct": false
     }
    ],
    "num": 2
   },
   {
    "question": "Соблюдение правил охраны труда — чья обязанность?",
    "options": [
     {
      "text": "Только работодателя",
      "correct": false
     },
     {
      "text": "Только работника",
      "correct": false
     },
     {
      "text": "Всех сотрудников",
      "correct": true
     },
     {
      "text": "Инспектора по труду",
      "correct": false
     },
     {
      "text": "Медсестры",
      "correct": false
     }
    ],
    "num": 3
   },
   {
    "question": "Что такое инструктаж?",
    "options": [
     {
      "text": "График отдыха",
      "correct": false
     },
     {
      "text": "Трудовой договор",
      "correct": false
     },
     {
      "text": "Процесс обучения правилам безопасности",
      "correct": true
     },
     {
      "text": "Отчетный документ",
      "correct": false
     },
     {
      "text": "Акт проверки",
      "correct": false
     }
    ],
    "num": 4
   },
   {
    "question": "Для чего нужен Трудовой кодекс?",
    "options": [
     {
      "text": "Наказывать работников",
      "correct": false
     },
     {
      "text": "Только регулировать деятельность профсоюзов",
      "correct": false
     },
     {
      "text": "Законно регулировать трудовые отношения",
      "correct": true
     },
     {
      "text": "Для утверждения производственного плана",
      "correct": false
     },
     {
      "text": "Только для женщин",
      "correct": false
     }
    ],
    "num": 5
   },
   {
    "question": "Кто проводит вводный инструктаж?",
    "options": [
     {
      "text": "Работник",
      "correct": false
     },
     {
      "text": "Инженер по охране труда",
      "correct": true
     },
     {
      "text": "Врач",
      "correct": false
     },
     {
      "text": "Председатель профсоюза",
      "correct": false
     },
     {
      "text": "Бухгалтер",
      "correct": false
     }
    ],
    "num": 6
   },
   {
    "question": "Как называются работы, включающие изготовление арматурных изделий, их укрупнительную сборку и установку в проектное положение?",
    "options": [
     {
      "text": "опалубочные",
      "correct": true
     },
     {
      "text": "бетонирование",
      "correct": false
     },
     {
      "text": "лущения",
      "correct": false
     },
     {
      "text": "прессования",
      "correct": false
     },
     {
      "text": "вырезания",
      "correct": false
     }
    ],
    "num": 7
   },
   {
    "question": "..- строительный материал в виде стержней, проволоки",
    "options": [
     {
      "text": "арматура",
      "correct": true
     },
     {
      "text": "материалы",
      "correct": false
     },
     {
      "text": "раствор",
      "correct": false
     },
     {
      "text": "заготовка",
      "correct": false
     },
     {
      "text": "сталь",
      "correct": false
     }
    ],
    "num": 8
   },
   {
    "question": "Показатель, характеризующий механические свойства арматуры:",
    "options": [
     {
      "text": "масса",
      "correct": false
     },
     {
      "text": "группа",
      "correct": false
     },
     {
      "text": "материал",
      "correct": false
     },
     {
      "text": "состав",
      "correct": false
     },
     {
      "text": "класс",
      "correct": true
     }
    ],
    "num": 9
   },
   {
    "question": "Как называют изделия из арматурной стали, используемые для армирования сборных и монолитных железобетонных конструкций?",
    "options": [
     {
      "text": "заготовка",
      "correct": false
     },
     {
      "text": "обработка заготовки",
      "correct": false
     },
     {
      "text": "размерные изделия",
      "correct": false
     },
     {
      "text": "арматурные изделия",
      "correct": true
     },
     {
      "text": "для заготовки",
      "correct": false
     }
    ],
    "num": 10
   },
   {
    "question": "Как называют арматурные изделия из стержней, расположенных в двух взаимно перпендикулярных направлениях и соединенных в местах их пересечения?",
    "options": [
     {
      "text": "сетки",
      "correct": true
     },
     {
      "text": "образец",
      "correct": false
     },
     {
      "text": "обработка заготовки",
      "correct": false
     },
     {
      "text": "угольники",
      "correct": false
     },
     {
      "text": "заготовки",
      "correct": false
     }
    ],
    "num": 11
   },
   {
    "question": "Как называют арматуру, которая воспринимает главным образом растягивающие усилия?",
    "options": [
     {
      "text": "рамочные",
      "correct": false
     },
     {
      "text": "рабочая",
      "correct": true
     },
     {
      "text": "фурнитурные",
      "correct": false
     },
     {
      "text": "балочные",
      "correct": false
     },
     {
      "text": "блоки",
      "correct": false
     }
    ],
    "num": 12
   },
   {
    "question": "Конструкция, состоящая из камней, уложенных на строительном растворе в определенном порядке, это -",
    "options": [
     {
      "text": "каменные работы",
      "correct": true
     },
     {
      "text": "работы",
      "correct": false
     },
     {
      "text": "кровельные работы",
      "correct": false
     },
     {
      "text": "отделочные работы",
      "correct": false
     },
     {
      "text": "оконные работы",
      "correct": false
     }
    ],
    "num": 13
   },
   {
    "question": "Каменьщик, может выполнять облицовочные работы",
    "options": [
     {
      "text": "2 разряд",
      "correct": false
     },
     {
      "text": "3 разряд",
      "correct": false
     },
     {
      "text": "4 разряд",
      "correct": true
     },
     {
      "text": "5 разряд",
      "correct": false
     },
     {
      "text": "6 разряд",
      "correct": false
     }
    ],
    "num": 14
   },
   {
    "question": "Многорядная система перевязки швов – это …?",
    "options": [
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "чередование",
      "correct": false
     },
     {
      "text": "конструкции",
      "correct": false
     },
     {
      "text": "порядок укладки рядов",
      "correct": true
     },
     {
      "text": "способ",
      "correct": false
     }
    ],
    "num": 15
   },
   {
    "question": "Чему равна толщина кладки стен в 3 кирпича",
    "options": [
     {
      "text": "510 см",
      "correct": false
     },
     {
      "text": "770 см",
      "correct": true
     },
     {
      "text": "540 см",
      "correct": false
     },
     {
      "text": "600 см",
      "correct": false
     },
     {
      "text": "640 см",
      "correct": false
     }
    ],
    "num": 16
   },
   {
    "question": "Как называется выступ в стене, кратное половине кирпича?",
    "options": [
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "пилястра",
      "correct": true
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     }
    ],
    "num": 17
   },
   {
    "question": "Какие размеры у половинки модульного кирпича?",
    "options": [
     {
      "text": "25х1х65",
      "correct": false
     },
     {
      "text": "125х120х88",
      "correct": true
     },
     {
      "text": "25х10х88",
      "correct": false
     },
     {
      "text": "10х10х88",
      "correct": false
     },
     {
      "text": "60х65х60",
      "correct": false
     }
    ],
    "num": 18
   },
   {
    "question": "Какова минимальная толщина цементно-песчаной стяжки?",
    "options": [
     {
      "text": "5 мм",
      "correct": false
     },
     {
      "text": "10 мм",
      "correct": false
     },
     {
      "text": "20 мм",
      "correct": true
     },
     {
      "text": "40 мм",
      "correct": false
     },
     {
      "text": "80 мм",
      "correct": false
     }
    ],
    "num": 19
   },
   {
    "question": "Какая стяжка применяется для скрытия инженерных коммуникаций?",
    "options": [
     {
      "text": "Тонкослойная",
      "correct": false
     },
     {
      "text": "Обычная",
      "correct": false
     },
     {
      "text": "Плавающая",
      "correct": true
     },
     {
      "text": "Жёсткая",
      "correct": false
     },
     {
      "text": "Сухая",
      "correct": false
     }
    ],
    "num": 20
   },
   {
    "question": "Какой элемент используется для обеспечения ровности стяжки?",
    "options": [
     {
      "text": "Шпатель",
      "correct": false
     },
     {
      "text": "Правило и маяки",
      "correct": true
     },
     {
      "text": "Кисть",
      "correct": false
     },
     {
      "text": "Молоток",
      "correct": false
     },
     {
      "text": "Перфоратор",
      "correct": false
     }
    ],
    "num": 21
   },
   {
    "question": "Для чего в бетонных конструкциях применяется арматурная сетка?",
    "options": [
     {
      "text": "Для увеличения сцепления с грунтом",
      "correct": false
     },
     {
      "text": "Для повышения прочности конструкции",
      "correct": true
     },
     {
      "text": "Для ускорения твердости бетона",
      "correct": false
     },
     {
      "text": "Для пошаговой усадки бетона",
      "correct": false
     },
     {
      "text": "Для равномерного распределения влаги",
      "correct": false
     }
    ],
    "num": 22
   },
   {
    "question": "Через сколько дней бетон наберет примерно 70% прочности?",
    "options": [
     {
      "text": "1 день",
      "correct": false
     },
     {
      "text": "3 дня",
      "correct": false
     },
     {
      "text": "7 дней",
      "correct": true
     },
     {
      "text": "14 дней",
      "correct": false
     },
     {
      "text": "28 дней",
      "correct": false
     }
    ],
    "num": 23
   },
   {
    "question": "Что не влияет на качество бетонной смеси?",
    "options": [
     {
      "text": "Пропорции компонентов",
      "correct": false
     },
     {
      "text": "Температура окружающей среды",
      "correct": false
     },
     {
      "text": "Марка цемента",
      "correct": false
     },
     {
      "text": "Время перемешивания",
      "correct": false
     },
     {
      "text": "Цвет бетона",
      "correct": true
     }
    ],
    "num": 24
   },
   {
    "question": "Что необходимо сделать после заливки бетона?",
    "options": [
     {
      "text": "Приготовление бетонной смеси",
      "correct": false
     },
     {
      "text": "Полить водой несколько дней",
      "correct": true
     },
     {
      "text": "Оставить без ограничений",
      "correct": false
     },
     {
      "text": "Уплотнить вибратором",
      "correct": false
     },
     {
      "text": "Укладка арматуры",
      "correct": false
     }
    ],
    "num": 25
   },
   {
    "question": "Как часто проводится основной инструктаж?",
    "options": [
     {
      "text": "Каждый день",
      "correct": false
     },
     {
      "text": "Раз в неделю",
      "correct": false
     },
     {
      "text": "Раз в полгода",
      "correct": true
     },
     {
      "text": "Раз в год",
      "correct": false
     },
     {
      "text": "Только при приеме нового работника",
      "correct": false
     }
    ],
    "num": 26
   },
   {
    "question": "Для чего выдаётся спецодежда?",
    "options": [
     {
      "text": "Для красоты",
      "correct": false
     },
     {
      "text": "Для защиты от внешних воздействий",
      "correct": true
     },
     {
      "text": "Чтобы быть в одинаковой форме",
      "correct": false
     },
     {
      "text": "Для тепла",
      "correct": false
     },
     {
      "text": "По правилам",
      "correct": false
     }
    ],
    "num": 27
   },
   {
    "question": "Что такое производственная травма?",
    "options": [
     {
      "text": "Травма дома",
      "correct": false
     },
     {
      "text": "Травма на отдыхе",
      "correct": false
     },
     {
      "text": "Травма на рабочем месте",
      "correct": true
     },
     {
      "text": "Травма на улице",
      "correct": false
     },
     {
      "text": "Бытовая травма",
      "correct": false
     }
    ],
    "num": 28
   },
   {
    "question": "Кто сообщает о производственном несчастном случае?",
    "options": [
     {
      "text": "Работник",
      "correct": false
     },
     {
      "text": "Коллега",
      "correct": false
     },
     {
      "text": "Непосредственный начальник",
      "correct": true
     },
     {
      "text": "Медсестра",
      "correct": false
     },
     {
      "text": "Врач",
      "correct": false
     }
    ],
    "num": 29
   },
   {
    "question": "Когда проводится специальный инструктаж?",
    "options": [
     {
      "text": "Только на занятиях",
      "correct": false
     },
     {
      "text": "Перед черезвычайными ситуациями",
      "correct": true
     },
     {
      "text": "В выходные дни",
      "correct": false
     },
     {
      "text": "На экзамене",
      "correct": false
     },
     {
      "text": "В конце недели",
      "correct": false
     }
    ],
    "num": 30
   },
   {
    "question": "Основные виды условий труда:",
    "options": [
     {
      "text": "Хорошие и плохие",
      "correct": false
     },
     {
      "text": "Безопасные и опасные",
      "correct": true
     },
     {
      "text": "Удобные и неудобные",
      "correct": false
     },
     {
      "text": "Открытые и закрытые",
      "correct": false
     },
     {
      "text": "Легкие и тяжелые",
      "correct": false
     }
    ],
    "num": 31
   },
   {
    "question": "Стыки стержней арматуры, выполненные с помощью сварки или с помощью гаек и муфт, являются:",
    "options": [
     {
      "text": "Прямыми",
      "correct": true
     },
     {
      "text": "Кривыми",
      "correct": false
     },
     {
      "text": "Поперечными",
      "correct": false
     },
     {
      "text": "Изделиями",
      "correct": false
     },
     {
      "text": "Дверными",
      "correct": false
     }
    ],
    "num": 32
   },
   {
    "question": "Арматурные изделия изготавливают в арматурном цехе согласно:",
    "options": [
     {
      "text": "Размерам",
      "correct": false
     },
     {
      "text": "Количеством",
      "correct": false
     },
     {
      "text": "Документам",
      "correct": false
     },
     {
      "text": "Схемам",
      "correct": false
     },
     {
      "text": "Рабочим чертежам",
      "correct": true
     }
    ],
    "num": 33
   },
   {
    "question": "Арматурную сталь следует хранить:",
    "options": [
     {
      "text": "на закрытых складах",
      "correct": true
     },
     {
      "text": "нельзя",
      "correct": false
     },
     {
      "text": "перпендикулярно",
      "correct": false
     },
     {
      "text": "параллельно",
      "correct": false
     },
     {
      "text": "в торец",
      "correct": false
     }
    ],
    "num": 34
   },
   {
    "question": "Назовите предельное отклонение линейных размеров арматурных элементов при их изготовлении:",
    "options": [
     {
      "text": "300 мм",
      "correct": false
     },
     {
      "text": "500 мм",
      "correct": false
     },
     {
      "text": "800 мм",
      "correct": false
     },
     {
      "text": "700 мм",
      "correct": false
     },
     {
      "text": "10 мм",
      "correct": true
     }
    ],
    "num": 35
   },
   {
    "question": "Работы, включающие установку опалубки, приготовление бетонной смеси, проверки правильности установки арматурных стержней, подачи смеси в опалубку, называют:",
    "options": [
     {
      "text": "бетонные",
      "correct": true
     },
     {
      "text": "столярные",
      "correct": false
     },
     {
      "text": "монтажные",
      "correct": false
     },
     {
      "text": "размерные",
      "correct": false
     },
     {
      "text": "высотные",
      "correct": false
     }
    ],
    "num": 36
   },
   {
    "question": "Строительный материал, состоящий из бетона и арматуры, называют:",
    "options": [
     {
      "text": "железобетон",
      "correct": true
     },
     {
      "text": "раствор",
      "correct": false
     },
     {
      "text": "сталь",
      "correct": false
     },
     {
      "text": "бетон",
      "correct": false
     },
     {
      "text": "стекло",
      "correct": false
     }
    ],
    "num": 37
   },
   {
    "question": "Как называется элемент кладки, расположенный с лицевой её стороны?:",
    "options": [
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "плинтус",
      "correct": false
     },
     {
      "text": "наружняя верста",
      "correct": true
     }
    ],
    "num": 38
   },
   {
    "question": "Шнур-причалка –это…?",
    "options": [
     {
      "text": "плинтус",
      "correct": false
     },
     {
      "text": "метла",
      "correct": false
     },
     {
      "text": "приспособление для кладки",
      "correct": true
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "в животноводстве",
      "correct": false
     }
    ],
    "num": 39
   },
   {
    "question": "Марка морозостойкости силикатного кирпича",
    "options": [
     {
      "text": "F15–F50",
      "correct": true
     },
     {
      "text": "Н15–Н50",
      "correct": false
     },
     {
      "text": "Ч15–Ч50",
      "correct": false
     },
     {
      "text": "Ю15–Ю50",
      "correct": false
     },
     {
      "text": "Ы15–Ы50",
      "correct": false
     }
    ],
    "num": 40
   },
   {
    "question": "Вертикальность углов здания проверяют:",
    "options": [
     {
      "text": "правилом",
      "correct": false
     },
     {
      "text": "порядовкой",
      "correct": false
     },
     {
      "text": "уровнем, отвесом",
      "correct": true
     },
     {
      "text": "угольником",
      "correct": false
     },
     {
      "text": "метровкой",
      "correct": false
     }
    ],
    "num": 41
   },
   {
    "question": "С какого камня начинается кладка углов и вертикальных ограничений стен в 1,5 и 2 кирпича по однорядной системе перевязки?:",
    "options": [
     {
      "text": "трёхчетвёрки",
      "correct": true
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "плинтус",
      "correct": false
     }
    ],
    "num": 42
   },
   {
    "question": "Для разметки рядов кладки, отметок низа и верха оконных и дверных проёмов применяют?",
    "options": [
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "плинтус",
      "correct": false
     },
     {
      "text": "порядовку",
      "correct": true
     }
    ],
    "num": 43
   },
   {
    "question": "Каменьщик разряда - высочайший уровень профессионального мастерства",
    "options": [
     {
      "text": "2 разряд",
      "correct": false
     },
     {
      "text": "3 разряд",
      "correct": false
     },
     {
      "text": "4 разряд",
      "correct": false
     },
     {
      "text": "5 разряд",
      "correct": false
     },
     {
      "text": "6 разряд",
      "correct": true
     }
    ],
    "num": 44
   },
   {
    "question": "Какой компонент НЕ входит в состав бетонной смеси?",
    "options": [
     {
      "text": "Цемент",
      "correct": false
     },
     {
      "text": "Вода",
      "correct": false
     },
     {
      "text": "Щебень",
      "correct": false
     },
     {
      "text": "Гипс",
      "correct": true
     },
     {
      "text": "Песок",
      "correct": false
     }
    ],
    "num": 45
   },
   {
    "question": "Почему важно правильно уплотнять бетонную смесь?",
    "options": [
     {
      "text": "Чтобы удалить воздух и пустоты",
      "correct": true
     },
     {
      "text": "Чтобы ускорить схватывание бетона",
      "correct": false
     },
     {
      "text": "Чтобы облегчить процесс",
      "correct": false
     },
     {
      "text": "Чтобы предотвратить образование трещин",
      "correct": false
     },
     {
      "text": "Чтобы улучшить сцепление со арматурой",
      "correct": false
     }
    ],
    "num": 46
   },
   {
    "question": "Какой фактор влияет на скорость затвердевания бетона?",
    "options": [
     {
      "text": "Температура окружающей среды",
      "correct": true
     },
     {
      "text": "Цветовые смеси",
      "correct": false
     },
     {
      "text": "Форма опалубки",
      "correct": false
     },
     {
      "text": "Толщина слоя арматуры",
      "correct": false
     },
     {
      "text": "Метод укладки",
      "correct": false
     }
    ],
    "num": 47
   },
   {
    "question": "Через сколько дней бетон наберет 100% прочности?",
    "options": [
     {
      "text": "3 дня",
      "correct": false
     },
     {
      "text": "7 дней",
      "correct": false
     },
     {
      "text": "14 дней",
      "correct": false
     },
     {
      "text": "28 дней",
      "correct": true
     },
     {
      "text": "60 дней",
      "correct": false
     }
    ],
    "num": 48
   },
   {
    "question": "Что произойдет, если в бетон добавить слишком много воды?",
    "options": [
     {
      "text": "Он станет прочнее",
      "correct": false
     },
     {
      "text": "Он быстрее затвердеет",
      "correct": false
     },
     {
      "text": "Он потеряет прочность",
      "correct": true
     },
     {
      "text": "Он станет более пластичным",
      "correct": false
     },
     {
      "text": "Улучшится сцепление со арматурой",
      "correct": false
     }
    ],
    "num": 49
   },
   {
    "question": "Какая функция опалубки при бетонировании?",
    "options": [
     {
      "text": "Придание формы конструкции",
      "correct": true
     },
     {
      "text": "Уменьшение расхода цемента",
      "correct": false
     },
     {
      "text": "Защита от атмосферных воздействий",
      "correct": false
     },
     {
      "text": "Усиление конструкции",
      "correct": false
     },
     {
      "text": "Ускорение затвердевания",
      "correct": false
     }
    ],
    "num": 50
   },
   {
    "question": "Кто отвечает за охрану труда?",
    "options": [
     {
      "text": "Бухгалтер",
      "correct": false
     },
     {
      "text": "Кладовщик",
      "correct": false
     },
     {
      "text": "Инженер или начальник",
      "correct": true
     },
     {
      "text": "Охранник",
      "correct": false
     },
     {
      "text": "Механик",
      "correct": false
     }
    ],
    "num": 51
   },
   {
    "question": "Что делать при пожаре в первую очередь?",
    "options": [
     {
      "text": "Собирать документы",
      "correct": false
     },
     {
      "text": "Брать личные вещи",
      "correct": false
     },
     {
      "text": "Спасать людей и сообщить о пожаре",
      "correct": true
     },
     {
      "text": "Открывать окно",
      "correct": false
     },
     {
      "text": "Искать воду",
      "correct": false
     }
    ],
    "num": 52
   },
   {
    "question": "Первая помощь при поражении электрическим током:",
    "options": [
     {
      "text": "Дать воду",
      "correct": false
     },
     {
      "text": "Садить",
      "correct": false
     },
     {
      "text": "Отключить источник тока",
      "correct": true
     },
     {
      "text": "Надеть теплую одежду",
      "correct": false
     },
     {
      "text": "Сохранять спокойствие",
      "correct": false
     }
    ],
    "num": 53
   },
   {
    "question": "Для чего нужны защитные очки?",
    "options": [
     {
      "text": "Для защиты от света",
      "correct": false
     },
     {
      "text": "Для защиты глаз от мелких предметов",
      "correct": true
     },
     {
      "text": "Для красоты",
      "correct": false
     },
     {
      "text": "От солнечного света",
      "correct": false
     },
     {
      "text": "Только для сварщиков",
      "correct": false
     }
    ],
    "num": 54
   },
   {
    "question": "Что используют для снижения шума?",
    "options": [
     {
      "text": "Металлические инструменты",
      "correct": false
     },
     {
      "text": "Звукоизоляционные материалы",
      "correct": true
     },
     {
      "text": "Специальная обувь",
      "correct": false
     },
     {
      "text": "Мыть водой",
      "correct": false
     },
     {
      "text": "Вентилятор",
      "correct": false
     }
    ],
    "num": 55
   },
   {
    "question": "Что должен сделать арматурщик в конце работы?",
    "options": [
     {
      "text": "Оставить инструменты",
      "correct": false
     },
     {
      "text": "Очистить всё и выключить оборудование",
      "correct": true
     },
     {
      "text": "Перейти к другой работе",
      "correct": false
     },
     {
      "text": "Только отдохнуть",
      "correct": false
     },
     {
      "text": "Сделать фото",
      "correct": false
     }
    ],
    "num": 56
   },
   {
    "question": "Расстояние между противоположными концами продольных стержней в сетке называют:",
    "options": [
     {
      "text": "длина",
      "correct": true
     },
     {
      "text": "размер",
      "correct": false
     },
     {
      "text": "слой",
      "correct": false
     },
     {
      "text": "конец",
      "correct": false
     },
     {
      "text": "радиус",
      "correct": false
     }
    ],
    "num": 57
   },
   {
    "question": "Стальные элементы, занкеренные в бетоне и предназначенные для соединения сборных железобетонных конструкций между собой или с другими конструкциями зданий и сооружений, называют:",
    "options": [
     {
      "text": "Волокна",
      "correct": false
     },
     {
      "text": "Поперечные",
      "correct": false
     },
     {
      "text": "Перпендикулярно",
      "correct": false
     },
     {
      "text": "Закладные детали",
      "correct": true
     },
     {
      "text": "Выемка",
      "correct": false
     }
    ],
    "num": 58
   },
   {
    "question": "Объемный арматурный элемент, образованный путем соединения арматурных сеток или отдельных стержней, называют:",
    "options": [
     {
      "text": "стамеска",
      "correct": false
     },
     {
      "text": "кусачки",
      "correct": false
     },
     {
      "text": "клещи",
      "correct": false
     },
     {
      "text": "крючок",
      "correct": false
     },
     {
      "text": "каркасы",
      "correct": true
     }
    ],
    "num": 59
   },
   {
    "question": "Арматуру, которая воспринимает главным образом поперечные усилия и предотвращает косые трещины в бетоне, называют:",
    "options": [
     {
      "text": "распределительная",
      "correct": true
     },
     {
      "text": "поперечная",
      "correct": false
     },
     {
      "text": "продольная",
      "correct": false
     },
     {
      "text": "пилы",
      "correct": false
     },
     {
      "text": "метериалы",
      "correct": false
     }
    ],
    "num": 60
   },
   {
    "question": "Стыки стержней арматуры, выполненные за счет нахлестки, являются:",
    "options": [
     {
      "text": "размерными",
      "correct": false
     },
     {
      "text": "угловыми",
      "correct": true
     },
     {
      "text": "разгрузочными",
      "correct": false
     },
     {
      "text": "деформирующие",
      "correct": false
     },
     {
      "text": "разрушающие",
      "correct": false
     }
    ],
    "num": 61
   },
   {
    "question": "Стержневая арматура диаметром до 10 мм поставляется согласно ТУ на завод в виде:",
    "options": [
     {
      "text": "мотков",
      "correct": true
     },
     {
      "text": "стальные",
      "correct": false
     },
     {
      "text": "бетонные",
      "correct": false
     },
     {
      "text": "рабочие",
      "correct": false
     },
     {
      "text": "разрушающие",
      "correct": false
     }
    ],
    "num": 62
   },
   {
    "question": "Сборочные кондукторы для укрупнительной сборки изделий, у которых технологическое оборудование перемещается от узла к узлу изделия, называют:",
    "options": [
     {
      "text": "Манипулятор",
      "correct": false
     },
     {
      "text": "Стационарный",
      "correct": true
     },
     {
      "text": "Класс",
      "correct": false
     },
     {
      "text": "Масса",
      "correct": false
     },
     {
      "text": "Техническая",
      "correct": false
     }
    ],
    "num": 63
   },
   {
    "question": "Каким рядом завершается кладка вертикального ограничения стены в 1 кирпич по многорядной системе перевязки?",
    "options": [
     {
      "text": "тычковым",
      "correct": true
     },
     {
      "text": "промежуточным",
      "correct": false
     },
     {
      "text": "оконным",
      "correct": false
     },
     {
      "text": "кладки",
      "correct": false
     },
     {
      "text": "никак",
      "correct": false
     }
    ],
    "num": 64
   },
   {
    "question": "Назовите способ кладки, применяемый при кладке забутки?",
    "options": [
     {
      "text": "вполуприсык",
      "correct": true
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "камень",
      "correct": false
     },
     {
      "text": "плинтус",
      "correct": false
     }
    ],
    "num": 65
   },
   {
    "question": "Какие размеры должны иметь сетки для армирования столбов:",
    "options": [
     {
      "text": "по размерам",
      "correct": false
     },
     {
      "text": "на столба",
      "correct": false
     },
     {
      "text": "на 2-3мм больше размеров сечения столба",
      "correct": true
     },
     {
      "text": "510х510",
      "correct": false
     },
     {
      "text": "120х120",
      "correct": false
     }
    ],
    "num": 66
   },
   {
    "question": "Для рядового кирпича на ребрах порядовки нарезаны насечки через каждые:",
    "options": [
     {
      "text": "50мм",
      "correct": false
     },
     {
      "text": "51мм",
      "correct": false
     },
     {
      "text": "77мм",
      "correct": true
     },
     {
      "text": "60мм",
      "correct": false
     },
     {
      "text": "61мм",
      "correct": false
     }
    ],
    "num": 67
   },
   {
    "question": "По какой системе перевязки ведут кладку столбов и узких простенков:",
    "options": [
     {
      "text": "трёхрядной",
      "correct": true
     },
     {
      "text": "10-рядной",
      "correct": false
     },
     {
      "text": "12-рядной",
      "correct": false
     },
     {
      "text": "55-рядной",
      "correct": false
     },
     {
      "text": "66-рядной",
      "correct": false
     }
    ],
    "num": 68
   },
   {
    "question": "Для проверки ровности лицевой поверхности кладки используют:",
    "options": [
     {
      "text": "закон",
      "correct": false
     },
     {
      "text": "замечание",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "правило",
      "correct": true
     }
    ],
    "num": 69
   },
   {
    "question": "Какой материал чаще всего используется для опалубки?",
    "options": [
     {
      "text": "Металл",
      "correct": false
     },
     {
      "text": "Дерево",
      "correct": true
     },
     {
      "text": "Стекло",
      "correct": false
     },
     {
      "text": "Гипс",
      "correct": false
     },
     {
      "text": "Резина",
      "correct": false
     }
    ],
    "num": 70
   },
   {
    "question": "Какую марку цемента обычно используют для бетонирования фундаментов?",
    "options": [
     {
      "text": "М100",
      "correct": false
     },
     {
      "text": "М200",
      "correct": false
     },
     {
      "text": "М300",
      "correct": false
     },
     {
      "text": "М400",
      "correct": true
     },
     {
      "text": "М500",
      "correct": false
     }
    ],
    "num": 71
   },
   {
    "question": "Какие добавки можно добавлять в бетонные смеси?",
    "options": [
     {
      "text": "Пластификаторы",
      "correct": false
     },
     {
      "text": "Противоморозные добавки",
      "correct": false
     },
     {
      "text": "Гидрофобизаторы",
      "correct": false
     },
     {
      "text": "Ускорители затвердевания",
      "correct": false
     },
     {
      "text": "Все вышеперечисленное",
      "correct": true
     }
    ],
    "num": 72
   },
   {
    "question": "Какой процент надежности набирает бетон за первые три ночи?",
    "options": [
     {
      "text": "10%",
      "correct": false
     },
     {
      "text": "20%",
      "correct": false
     },
     {
      "text": "30%",
      "correct": true
     },
     {
      "text": "50%",
      "correct": false
     },
     {
      "text": "70%",
      "correct": false
     }
    ],
    "num": 73
   },
   {
    "question": "В каком случае бетонную поверхность нужно увлажнять?",
    "options": [
     {
      "text": "При жаркой погоде",
      "correct": true
     },
     {
      "text": "В складах",
      "correct": false
     },
     {
      "text": "В любое время года",
      "correct": false
     },
     {
      "text": "В зимний период",
      "correct": false
     },
     {
      "text": "В закрытых помещениях",
      "correct": false
     }
    ],
    "num": 74
   },
   {
    "question": "Какой из традиционных факторов НЕ влияет на прочность бетона?",
    "options": [
     {
      "text": "Водоцементное соотношение",
      "correct": false
     },
     {
      "text": "Марка цемента",
      "correct": false
     },
     {
      "text": "Температура окружающей среды",
      "correct": false
     },
     {
      "text": "Цвет бетонной смеси",
      "correct": true
     },
     {
      "text": "Условия ухода за бетоном",
      "correct": false
     }
    ],
    "num": 75
   },
   {
    "question": "Каким должен быть уровень освещённости на производстве?",
    "options": [
     {
      "text": "Слабым",
      "correct": false
     },
     {
      "text": "Нормальным и достаточным",
      "correct": true
     },
     {
      "text": "Очень сильным",
      "correct": false
     },
     {
      "text": "Ночным",
      "correct": false
     },
     {
      "text": "Тёмным",
      "correct": false
     }
    ],
    "num": 76
   },
   {
    "question": "Для чего устанавливаются знаки безопасности?",
    "options": [
     {
      "text": "Для украшения",
      "correct": false
     },
     {
      "text": "Для предупреждения людей и указания направления",
      "correct": true
     },
     {
      "text": "-Для цветового сочетания",
      "correct": false
     },
     {
      "text": "-Только на стену",
      "correct": false
     },
     {
      "text": "-В эстетических целях",
      "correct": false
     }
    ],
    "num": 77
   },
   {
    "question": "Что относится к вредным производственным факторам?",
    "options": [
     {
      "text": "Свет",
      "correct": false
     },
     {
      "text": "Шум, пыль, токсические вещества",
      "correct": true
     },
     {
      "text": "Температура комфорта",
      "correct": false
     },
     {
      "text": "Музыка на работе",
      "correct": false
     },
     {
      "text": "Краска на стенах",
      "correct": false
     }
    ],
    "num": 78
   },
   {
    "question": "Что такое риск травмы?",
    "options": [
     {
      "text": "Вероятность получения травмы",
      "correct": true
     },
     {
      "text": "Сила удара",
      "correct": false
     },
     {
      "text": "Время отдыха",
      "correct": false
     },
     {
      "text": "Зарплата",
      "correct": false
     },
     {
      "text": "Качество инструмента",
      "correct": false
     }
    ],
    "num": 79
   },
   {
    "question": "Какой документ регламентирует безопасную работу с оборудованием?",
    "options": [
     {
      "text": "Трудовой кодекс",
      "correct": false
     },
     {
      "text": "Инструкция по эксплуатации",
      "correct": true
     },
     {
      "text": "Правила дорожного движения",
      "correct": false
     },
     {
      "text": "Гигиенический регламент",
      "correct": false
     },
     {
      "text": "Ведомость учета",
      "correct": false
     }
    ],
    "num": 80
   },
   {
    "question": "Что из перечисленного относится к личной защите?",
    "options": [
     {
      "text": "Рабочее место",
      "correct": false
     },
     {
      "text": "Перчатки, каска, очки",
      "correct": true
     },
     {
      "text": "Сигнальные знаки",
      "correct": false
     },
     {
      "text": "Машины",
      "correct": false
     },
     {
      "text": "Таблички",
      "correct": false
     }
    ],
    "num": 81
   },
   {
    "question": "Какой сигнал обозначает пожар?",
    "options": [
     {
      "text": "Звуковой сигнал",
      "correct": false
     },
     {
      "text": "Сирена и световой сигнал",
      "correct": true
     },
     {
      "text": "Красная лампа на улице",
      "correct": false
     },
     {
      "text": "Светофор",
      "correct": false
     },
     {
      "text": "Музыкальный сигнал",
      "correct": false
     }
    ],
    "num": 82
   },
   {
    "question": "Назовите предельную длину отдельного стержня при изготовлении арматурных элементов:",
    "options": [
     {
      "text": "16 м",
      "correct": false
     },
     {
      "text": "18 м",
      "correct": false
     },
     {
      "text": "10 м",
      "correct": false
     },
     {
      "text": "11 м",
      "correct": false
     },
     {
      "text": "12 м",
      "correct": true
     }
    ],
    "num": 83
   },
   {
    "question": "Работы по установке опалубки и распалубливанию конструкций называют:",
    "options": [
     {
      "text": "слесарные",
      "correct": false
     },
     {
      "text": "монтажные",
      "correct": false
     },
     {
      "text": "опалубочные",
      "correct": true
     },
     {
      "text": "бетон",
      "correct": false
     },
     {
      "text": "арматура",
      "correct": false
     }
    ],
    "num": 84
   },
   {
    "question": "Строительный материал, состоящий из вяжущего, заполнителей, воды и добавок, называют:",
    "options": [
     {
      "text": "Манипулятор",
      "correct": false
     },
     {
      "text": "Армопояс",
      "correct": false
     },
     {
      "text": "Каркас",
      "correct": false
     },
     {
      "text": "Арматура",
      "correct": false
     },
     {
      "text": "Раствор",
      "correct": true
     }
    ],
    "num": 85
   },
   {
    "question": "Расстояние между противоположными концами поперечных стержней в сетке называют:",
    "options": [
     {
      "text": "Ширина",
      "correct": true
     },
     {
      "text": "Размер",
      "correct": false
     },
     {
      "text": "Масса",
      "correct": false
     },
     {
      "text": "Класс",
      "correct": false
     },
     {
      "text": "Радиус",
      "correct": false
     }
    ],
    "num": 86
   },
   {
    "question": "Стальные элементы в виде петлевых выпусков, которые заанкерены в конструкции и за которые зацепляют конструкцию крюками, называют:",
    "options": [
     {
      "text": "маяки",
      "correct": false
     },
     {
      "text": "монтажные петли",
      "correct": true
     },
     {
      "text": "детали",
      "correct": false
     },
     {
      "text": "изделия",
      "correct": false
     },
     {
      "text": "раствор",
      "correct": false
     }
    ],
    "num": 87
   },
   {
    "question": "Поперечную распределительную арматуру пространственных каркасов балок, колонн, свай и других изделий, называют:",
    "options": [
     {
      "text": "хомуты",
      "correct": true
     },
     {
      "text": "перекрытие",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "стены",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     }
    ],
    "num": 88
   },
   {
    "question": "Какой длины должна быть ручка молотка-кирочки:",
    "options": [
     {
      "text": "500мм",
      "correct": false
     },
     {
      "text": "600мм",
      "correct": false
     },
     {
      "text": "350мм",
      "correct": true
     },
     {
      "text": "510мм",
      "correct": false
     },
     {
      "text": "610мм",
      "correct": false
     }
    ],
    "num": 89
   },
   {
    "question": "Каким рядом завершают кладку клинчатых перемычек?",
    "options": [
     {
      "text": "замковым",
      "correct": true
     },
     {
      "text": "закон",
      "correct": false
     },
     {
      "text": "замечание",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     }
    ],
    "num": 90
   },
   {
    "question": "Через сколько рядов кладки выполняют её армирование сетчатой арматурой:",
    "options": [
     {
      "text": "20 рядов",
      "correct": false
     },
     {
      "text": "30 рядов",
      "correct": false
     },
     {
      "text": "5 рядов",
      "correct": true
     },
     {
      "text": "40 рядов",
      "correct": false
     },
     {
      "text": "10 рядов",
      "correct": false
     }
    ],
    "num": 91
   },
   {
    "question": "Каков должен быть запас кирпича или камней на рабочем месте каменщика:",
    "options": [
     {
      "text": "неделя",
      "correct": false
     },
     {
      "text": "на 2-4 часа работы",
      "correct": true
     },
     {
      "text": "месяц",
      "correct": false
     },
     {
      "text": "пол месяца",
      "correct": false
     },
     {
      "text": "на год",
      "correct": false
     }
    ],
    "num": 92
   },
   {
    "question": "При кладке простенков поддоны с кирпичом ставят",
    "options": [
     {
      "text": "против простенков",
      "correct": true
     },
     {
      "text": "в простенке",
      "correct": false
     },
     {
      "text": "в стене",
      "correct": false
     },
     {
      "text": "в ящике для раствора",
      "correct": false
     },
     {
      "text": "в ящике",
      "correct": false
     }
    ],
    "num": 93
   },
   {
    "question": "При кладке простенков ящики с раствором ставят",
    "options": [
     {
      "text": "в простенке",
      "correct": false
     },
     {
      "text": "в стене",
      "correct": false
     },
     {
      "text": "в ящике для раствора",
      "correct": false
     },
     {
      "text": "в ящике",
      "correct": false
     },
     {
      "text": "против проемов",
      "correct": true
     }
    ],
    "num": 94
   },
   {
    "question": "Какой материал чаще всего используют для изготовления арматуры?",
    "options": [
     {
      "text": "Алюминий",
      "correct": false
     },
     {
      "text": "Пластик",
      "correct": false
     },
     {
      "text": "Стеклопластик",
      "correct": false
     },
     {
      "text": "Сталь",
      "correct": true
     },
     {
      "text": "Бетон",
      "correct": false
     }
    ],
    "num": 95
   },
   {
    "question": "Что означает термин «осадка конуса» в бетоне?",
    "options": [
     {
      "text": "Время схватывания",
      "correct": false
     },
     {
      "text": "Способность",
      "correct": false
     },
     {
      "text": "Показатель жизнеспособности бетонной смеси",
      "correct": true
     },
     {
      "text": "Скорость",
      "correct": false
     },
     {
      "text": "Измерение температуры",
      "correct": false
     }
    ],
    "num": 96
   },
   {
    "question": "Какой метод укладки бетона используется при возведении больших бетонных конструкций?",
    "options": [
     {
      "text": "Ручное",
      "correct": false
     },
     {
      "text": "Насосная подача",
      "correct": true
     },
     {
      "text": "Ведрами",
      "correct": false
     },
     {
      "text": "Ковшами",
      "correct": false
     },
     {
      "text": "Засыпка",
      "correct": false
     }
    ],
    "num": 97
   },
   {
    "question": "Как влияет содержание воды в бетонной смеси?",
    "options": [
     {
      "text": "Увеличивает прочность",
      "correct": false
     },
     {
      "text": "Уменьшает подвижность",
      "correct": false
     },
     {
      "text": "Ускоряет затвердевание",
      "correct": false
     },
     {
      "text": "Ухудшает прочность бетона",
      "correct": true
     },
     {
      "text": "Меняет цвет",
      "correct": false
     }
    ],
    "num": 98
   },
   {
    "question": "Что обязательно укладывается между основанием и плавающей стяжкой?",
    "options": [
     {
      "text": "Арматура",
      "correct": false
     },
     {
      "text": "Гидро- или теплоизоляционный слой",
      "correct": true
     },
     {
      "text": "Декоративное покрытие",
      "correct": false
     },
     {
      "text": "Краска",
      "correct": false
     },
     {
      "text": "Песок",
      "correct": false
     }
    ],
    "num": 99
   },
   {
    "question": "В каких условиях требуется использование противоморозных средств?",
    "options": [
     {
      "text": "При температуре ниже +5°С",
      "correct": true
     },
     {
      "text": "При температуре выше +25°С",
      "correct": false
     },
     {
      "text": "В условиях повышенной влажности",
      "correct": false
     },
     {
      "text": "При заливке фундамента",
      "correct": false
     },
     {
      "text": "В помещении с постоянной температурой",
      "correct": false
     }
    ],
    "num": 100
   }
  ]
 },
 {
  "id": "test2",
  "title": "ПМ1 — Здания и сооружения",
  "source": "пм1-131-2025",
  "questions": [
   {
    "question": "Здание -это",
    "options": [
     {
      "text": "Наземные постройки с помещениями для отдыха, учебы, работы и т.д.",
      "correct": true
     },
     {
      "text": "Постройки необходимые для постоянного и временного проживания",
      "correct": false
     },
     {
      "text": "Постройки жилого назначения.",
      "correct": false
     },
     {
      "text": "Постройки технического назначения",
      "correct": false
     },
     {
      "text": "Постройки для удовлетворения материальных потребностей",
      "correct": false
     }
    ],
    "num": 1
   },
   {
    "question": "Сохранение заданного температурно-влажного режима в помещениях отвечает требованиям",
    "options": [
     {
      "text": "теплоизоляции",
      "correct": true
     },
     {
      "text": "прочности",
      "correct": false
     },
     {
      "text": "постройки",
      "correct": false
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "долговечности",
      "correct": false
     }
    ],
    "num": 2
   },
   {
    "question": "К первой степени долговечности относят здания, срок службы которых составляет не менее.,.",
    "options": [
     {
      "text": "100 лет",
      "correct": true
     },
     {
      "text": "5 лет",
      "correct": false
     },
     {
      "text": "50 лет",
      "correct": false
     },
     {
      "text": "20 лет",
      "correct": false
     },
     {
      "text": "75лет",
      "correct": false
     }
    ],
    "num": 3
   },
   {
    "question": "Степень огнестойкости здания с каменными конструкциями",
    "options": [
     {
      "text": "I-III",
      "correct": true
     },
     {
      "text": "V",
      "correct": false
     },
     {
      "text": "П",
      "correct": false
     },
     {
      "text": "VII",
      "correct": false
     },
     {
      "text": "VI",
      "correct": false
     }
    ],
    "num": 4
   },
   {
    "question": "По классам здания подразделяются на",
    "options": [
     {
      "text": "IV класса",
      "correct": true
     },
     {
      "text": "III класса",
      "correct": false
     },
     {
      "text": "V классов",
      "correct": false
     },
     {
      "text": "Х классов",
      "correct": false
     },
     {
      "text": "П класса",
      "correct": false
     }
    ],
    "num": 5
   },
   {
    "question": "По назначению классифицируются здания на:",
    "options": [
     {
      "text": "Гражданские, промышленные, сельскохозяйственные",
      "correct": true
     },
     {
      "text": "Жилые, общественные, промышленные",
      "correct": false
     },
     {
      "text": "Общественные, промышленные, жилые",
      "correct": false
     },
     {
      "text": "Общественные, промышленные",
      "correct": false
     },
     {
      "text": "Гражданские, промышленные",
      "correct": false
     }
    ],
    "num": 6
   },
   {
    "question": "Попадание прямых солнечных лучей в помещение называют",
    "options": [
     {
      "text": "инсоляция",
      "correct": true
     },
     {
      "text": "вентиляция",
      "correct": false
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "жилые",
      "correct": false
     },
     {
      "text": "пароизоляция",
      "correct": false
     }
    ],
    "num": 7
   },
   {
    "question": "Соответствие здания своему назначению отражает",
    "options": [
     {
      "text": "функциональные требования",
      "correct": true
     },
     {
      "text": "глобальные требования",
      "correct": false
     },
     {
      "text": "индустриальные требования",
      "correct": false
     },
     {
      "text": "вентиляционные требования",
      "correct": false
     },
     {
      "text": "погодные требования",
      "correct": false
     }
    ],
    "num": 8
   },
   {
    "question": "Способность здания сохранять равновесие при внешних воздействиях называется",
    "options": [
     {
      "text": "устойчивостью",
      "correct": true
     },
     {
      "text": "долговечностью",
      "correct": false
     },
     {
      "text": "жесткостью",
      "correct": false
     },
     {
      "text": "огнестойкостью",
      "correct": false
     },
     {
      "text": "прочностью",
      "correct": false
     }
    ],
    "num": 9
   },
   {
    "question": "Сооружения, предназначенные для проживания людей.",
    "options": [
     {
      "text": "здания для постоянного или временного проживания",
      "correct": true
     },
     {
      "text": "здания для размещения различных производств",
      "correct": false
     },
     {
      "text": "здания для сельскохозяйственных нужд",
      "correct": false
     },
     {
      "text": "здания для социального обслуживания населения",
      "correct": false
     },
     {
      "text": "здания для общества",
      "correct": false
     }
    ],
    "num": 10
   },
   {
    "question": "Что такое оси в здании?",
    "options": [
     {
      "text": "Это условные линии, которые представляет собой размер",
      "correct": true
     },
     {
      "text": "Это элементы относительно в плане",
      "correct": false
     },
     {
      "text": "Это обозначающие ключевые элементы",
      "correct": false
     },
     {
      "text": "Пространственные ячейки, расположенные в здании",
      "correct": false
     },
     {
      "text": "Система плана",
      "correct": false
     }
    ],
    "num": 11
   },
   {
    "question": "Объемно-планировочное решение -это",
    "options": [
     {
      "text": "Система размещения помещений в здании",
      "correct": true
     },
     {
      "text": "Соответствии с их функциональным назначением",
      "correct": false
     },
     {
      "text": "Система вертикальных элементов здания",
      "correct": false
     },
     {
      "text": "Линии, которые представляет собой размер",
      "correct": false
     },
     {
      "text": "Пространственные ячейки",
      "correct": false
     }
    ],
    "num": 12
   },
   {
    "question": "Помещения расположенные между перекрытиями:",
    "options": [
     {
      "text": "Этажи",
      "correct": true
     },
     {
      "text": "Секции",
      "correct": false
     },
     {
      "text": "Комнаты",
      "correct": false
     },
     {
      "text": "Блоки",
      "correct": false
     },
     {
      "text": "Коридоры",
      "correct": false
     }
    ],
    "num": 13
   },
   {
    "question": "Характер остекления, форму и размеры окон принимают",
    "options": [
     {
      "text": "на основе светотехнического расчета",
      "correct": true
     },
     {
      "text": "на основе теплотехнического расчета",
      "correct": false
     },
     {
      "text": "по размеру",
      "correct": false
     },
     {
      "text": "по этажам",
      "correct": false
     },
     {
      "text": "конструктивно",
      "correct": false
     }
    ],
    "num": 14
   },
   {
    "question": "Для устройства проемов в кирпичных стенах предусматривают",
    "options": [
     {
      "text": "перемычки",
      "correct": true
     },
     {
      "text": "панели",
      "correct": false
     },
     {
      "text": "блоки",
      "correct": false
     },
     {
      "text": "оконные блоки",
      "correct": false
     },
     {
      "text": "деформационные швы",
      "correct": false
     }
    ],
    "num": 15
   },
   {
    "question": "Фундамент в виде монолитной железобетонной плиты, устраиваемый под всей площадью здания называется",
    "options": [
     {
      "text": "сплошной",
      "correct": true
     },
     {
      "text": "столбчатый",
      "correct": false
     },
     {
      "text": "блочный",
      "correct": false
     },
     {
      "text": "панель",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     }
    ],
    "num": 16
   },
   {
    "question": "Отверстие в стенах для окон и дверей называется",
    "options": [
     {
      "text": "проем",
      "correct": true
     },
     {
      "text": "перемычка",
      "correct": false
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "цоколь",
      "correct": false
     },
     {
      "text": "простенок",
      "correct": false
     }
    ],
    "num": 17
   },
   {
    "question": "Конструктивные элементы, изолирующие помещение от внешней среды называются",
    "options": [
     {
      "text": "ограждающие",
      "correct": true
     },
     {
      "text": "совмещающие",
      "correct": false
     },
     {
      "text": "комбинированные",
      "correct": false
     },
     {
      "text": "несущие",
      "correct": false
     },
     {
      "text": "межпролетные",
      "correct": false
     }
    ],
    "num": 18
   },
   {
    "question": "Укажите толщину кирпичной кладки в 2 кирпича",
    "options": [
     {
      "text": "510 мм",
      "correct": true
     },
     {
      "text": "200 мм",
      "correct": false
     },
     {
      "text": "300 мм",
      "correct": false
     },
     {
      "text": "600 мм",
      "correct": false
     },
     {
      "text": "700 мм",
      "correct": false
     }
    ],
    "num": 19
   },
   {
    "question": "Двери на путях эвакуации устраивают",
    "options": [
     {
      "text": "открывающимися по направлению движения",
      "correct": true
     },
     {
      "text": "подъемными",
      "correct": false
     },
     {
      "text": "складывающимися напротив движения",
      "correct": false
     },
     {
      "text": "откатными",
      "correct": false
     },
     {
      "text": "раздвижными",
      "correct": false
     }
    ],
    "num": 20
   },
   {
    "question": "Нижняя часть наружных стен, облицованная керамической плиткой, называется",
    "options": [
     {
      "text": "цоколь",
      "correct": true
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "перемычка",
      "correct": false
     },
     {
      "text": "проем",
      "correct": false
     },
     {
      "text": "простенок",
      "correct": false
     }
    ],
    "num": 21
   },
   {
    "question": "Для защиты конструктивных элементов фундамента от грунтовых вод выполняют",
    "options": [
     {
      "text": "гидроизоляцию",
      "correct": true
     },
     {
      "text": "теплоизоляцию",
      "correct": false
     },
     {
      "text": "звукоизоляцию",
      "correct": false
     },
     {
      "text": "пароизоляцию",
      "correct": false
     },
     {
      "text": "светоизоляцию",
      "correct": false
     }
    ],
    "num": 22
   },
   {
    "question": "Толщина кирпичных стен в 1,5 кирпича составляет",
    "options": [
     {
      "text": "380 мм",
      "correct": true
     },
     {
      "text": "700 мм",
      "correct": false
     },
     {
      "text": "200 мм",
      "correct": false
     },
     {
      "text": "600 мм",
      "correct": false
     },
     {
      "text": "500 мм",
      "correct": false
     }
    ],
    "num": 23
   },
   {
    "question": "Стандартная толщина горизонтального (продольного) шва в кирпичной кладке",
    "options": [
     {
      "text": "12 мм",
      "correct": true
     },
     {
      "text": "20 мм",
      "correct": false
     },
     {
      "text": "24 мм",
      "correct": false
     },
     {
      "text": "10 мм",
      "correct": false
     },
     {
      "text": "14 мм",
      "correct": false
     }
    ],
    "num": 24
   },
   {
    "question": "Горизонтальный элемент здания, разделяющий его внутреннее пространство на этажи называется",
    "options": [
     {
      "text": "крыша",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "перекрытие",
      "correct": true
     }
    ],
    "num": 25
   },
   {
    "question": "По способу выполнения бетонные и железобетонные конструкции могут быть",
    "options": [
     {
      "text": "сборные, монолитные",
      "correct": true
     },
     {
      "text": "каменные",
      "correct": false
     },
     {
      "text": "каменные, сборные",
      "correct": false
     },
     {
      "text": "сборно-монолитные, каменные",
      "correct": false
     },
     {
      "text": "каменные, монолитные",
      "correct": false
     }
    ],
    "num": 26
   },
   {
    "question": "Свайные фундаменты устраивают:",
    "options": [
     {
      "text": "при залегании в верхней части основания слабых грунтов",
      "correct": true
     },
     {
      "text": "в кирпичи, уложенным длинной стороной вдоль стены",
      "correct": false
     },
     {
      "text": "в конструкцию из кирпича, уложенных на растворе",
      "correct": false
     },
     {
      "text": "в мерзлых грунтах",
      "correct": false
     },
     {
      "text": "в глинистых грунтах",
      "correct": false
     }
    ],
    "num": 27
   },
   {
    "question": "Несущей конструкцией балкона служит",
    "options": [
     {
      "text": "плита, защемленная в стену",
      "correct": true
     },
     {
      "text": "ригель, ограждающая перед кровлем",
      "correct": false
     },
     {
      "text": "фундамент, закрытая",
      "correct": false
     },
     {
      "text": "плита перекрытия",
      "correct": false
     },
     {
      "text": "балка",
      "correct": false
     }
    ],
    "num": 28
   },
   {
    "question": "Конструкцию из кирпича, уложенных на растворе, называют",
    "options": [
     {
      "text": "кладка",
      "correct": true
     },
     {
      "text": "забутка",
      "correct": false
     },
     {
      "text": "расшивка",
      "correct": false
     },
     {
      "text": "ложок",
      "correct": false
     },
     {
      "text": "перевязка",
      "correct": false
     }
    ],
    "num": 29
   },
   {
    "question": "Кирпичи, уложенные длинной стороной вдоль стены, образуют",
    "options": [
     {
      "text": "ложковый ряд",
      "correct": true
     },
     {
      "text": "перевязку",
      "correct": false
     },
     {
      "text": "кладку",
      "correct": false
     },
     {
      "text": "забутку",
      "correct": false
     },
     {
      "text": "расшивку",
      "correct": false
     }
    ],
    "num": 30
   },
   {
    "question": "Вертикальные ненесущие ограждающие конструкции, разделяющие помещения",
    "options": [
     {
      "text": "перегородки",
      "correct": true
     },
     {
      "text": "колонны",
      "correct": false
     },
     {
      "text": "стены",
      "correct": false
     },
     {
      "text": "двери",
      "correct": false
     },
     {
      "text": "окна",
      "correct": false
     }
    ],
    "num": 31
   },
   {
    "question": "Крыша с наклонной поверхностью кровли называется",
    "options": [
     {
      "text": "скатная",
      "correct": true
     },
     {
      "text": "эксплуатируемая",
      "correct": false
     },
     {
      "text": "совмещенная",
      "correct": false
     },
     {
      "text": "плоская",
      "correct": false
     },
     {
      "text": "сборная железобетонная",
      "correct": false
     }
    ],
    "num": 32
   },
   {
    "question": "Виды осей здания в плане",
    "options": [
     {
      "text": "Продольные и поперечные",
      "correct": true
     },
     {
      "text": "Размерные и не размерные",
      "correct": false
     },
     {
      "text": "Наклонная, не наклонная",
      "correct": false
     },
     {
      "text": "Подземная, надземная",
      "correct": false
     }
    ],
    "num": 33
   },
   {
    "question": "Подземная часть здания, воспринимающая нагрузки от вышележащих конструкции и передающая их на основание",
    "options": [
     {
      "text": "фундамент",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     },
     {
      "text": "опора",
      "correct": false
     }
    ],
    "num": 34
   },
   {
    "question": "Наклонные балки на двух опорах в чердачной крыше называются",
    "options": [
     {
      "text": "стропила",
      "correct": true
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "архитектура",
      "correct": false
     },
     {
      "text": "фасад",
      "correct": false
     },
     {
      "text": "стена",
      "correct": false
     }
    ],
    "num": 35
   },
   {
    "question": "Несущая часть совмещенной крыши",
    "options": [
     {
      "text": "плита покрытия",
      "correct": true
     },
     {
      "text": "пароизоляция",
      "correct": false
     },
     {
      "text": "рулонный ковер из четырех слоев рубероида",
      "correct": false
     },
     {
      "text": "выравнивающая стяжка",
      "correct": false
     },
     {
      "text": "защитный слой из гравия, втопленный в битумную мастику",
      "correct": false
     }
    ],
    "num": 36
   },
   {
    "question": "Размер двухмаршевой лестницы",
    "options": [
     {
      "text": "300* 150 мм",
      "correct": true
     },
     {
      "text": "150*150 мм",
      "correct": false
     },
     {
      "text": "300*300 мм",
      "correct": false
     },
     {
      "text": "250*250 мм",
      "correct": false
     },
     {
      "text": "250*150 мм",
      "correct": false
     }
    ],
    "num": 37
   },
   {
    "question": "Какие фундаменты устраивают под несущие стены гражданских зданий:",
    "options": [
     {
      "text": "ленточные фундаменты",
      "correct": true
     },
     {
      "text": "фундаменты в здании",
      "correct": false
     },
     {
      "text": "отдельные фундаменты",
      "correct": false
     },
     {
      "text": "массивные фундаменты",
      "correct": false
     },
     {
      "text": "свайные фундаменты",
      "correct": false
     }
    ],
    "num": 38
   },
   {
    "question": "Типы зданий по конструктивности",
    "options": [
     {
      "text": "Бескаркасный, каркасный, с неполным каркасом",
      "correct": true
     },
     {
      "text": "Каркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный , с неполным каркасом",
      "correct": false
     }
    ],
    "num": 39
   },
   {
    "question": "Отверстие, оставленное в стенах или перегородках",
    "options": [
     {
      "text": "дверной проем",
      "correct": true
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "простенок",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "крыша",
      "correct": false
     }
    ],
    "num": 40
   },
   {
    "question": "Завершающий элемент здания, защищающий его от внешней среды",
    "options": [
     {
      "text": "крыша",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "перекрытие",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 41
   },
   {
    "question": "По способу возведения бетонные и железобетонные конструкции могут быть",
    "options": [
     {
      "text": "сборные, монолитные",
      "correct": true
     },
     {
      "text": "каменные",
      "correct": false
     },
     {
      "text": "каменные, сборные",
      "correct": false
     },
     {
      "text": "сборно-монолитные, каменные",
      "correct": false
     },
     {
      "text": "каменные, монолитные",
      "correct": false
     }
    ],
    "num": 42
   },
   {
    "question": "Ряды кладки, выходящие на фасадную поверхность, называют",
    "options": [
     {
      "text": "лицевая верста",
      "correct": true
     },
     {
      "text": "тычковый ряд",
      "correct": false
     },
     {
      "text": "ложковый ряд",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 43
   },
   {
    "question": "Участок стены, расположенный между проемами, называется",
    "options": [
     {
      "text": "простенок",
      "correct": true
     },
     {
      "text": "цоколь",
      "correct": false
     },
     {
      "text": "проем",
      "correct": false
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "перемычка",
      "correct": false
     }
    ],
    "num": 44
   },
   {
    "question": "Подвижное ограждение в проеме стены",
    "options": [
     {
      "text": "дверь",
      "correct": true
     },
     {
      "text": "плита",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "ригель",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     }
    ],
    "num": 45
   },
   {
    "question": "Укажите толщину кирпичной кладки в 2,5 кирпича",
    "options": [
     {
      "text": "640 мм",
      "correct": true
     },
     {
      "text": "500мм",
      "correct": false
     },
     {
      "text": "700 мм",
      "correct": false
     },
     {
      "text": "300 мм",
      "correct": false
     },
     {
      "text": "200 мм",
      "correct": false
     }
    ],
    "num": 46
   },
   {
    "question": "Высота дверей принимается",
    "options": [
     {
      "text": "2000, 2300 мм",
      "correct": true
     },
     {
      "text": "1500, 1800 мм",
      "correct": false
     },
     {
      "text": "1200, 1500 мм",
      "correct": false
     },
     {
      "text": "1200, 14000 мм",
      "correct": false
     },
     {
      "text": "1400, 1800 мм",
      "correct": false
     }
    ],
    "num": 47
   },
   {
    "question": "Верхнюю часть фундамента называют",
    "options": [
     {
      "text": "Подошвой",
      "correct": true
     },
     {
      "text": "Зданием",
      "correct": false
     },
     {
      "text": "Колонной",
      "correct": false
     },
     {
      "text": "Окном",
      "correct": false
     },
     {
      "text": "Дверью",
      "correct": false
     }
    ],
    "num": 48
   },
   {
    "question": "Под колонны устраивают",
    "options": [
     {
      "text": "столбчатые фундаменты",
      "correct": true
     },
     {
      "text": "каркасное здание",
      "correct": false
     },
     {
      "text": "колонны",
      "correct": false
     },
     {
      "text": "длинный фундамент",
      "correct": false
     },
     {
      "text": "лицевая верста",
      "correct": false
     }
    ],
    "num": 49
   },
   {
    "question": "Светопрозрачное ограждение для освещения и проветривания",
    "options": [
     {
      "text": "Окно",
      "correct": true
     },
     {
      "text": "Дверь",
      "correct": false
     },
     {
      "text": "Здание",
      "correct": false
     },
     {
      "text": "Фундамент",
      "correct": false
     },
     {
      "text": "Колонны",
      "correct": false
     }
    ],
    "num": 50
   },
   {
    "question": "Какова высота блока ФБС 24.4.6?",
    "options": [
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "600 мм",
      "correct": true
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": false
     },
     {
      "text": "1900 мм",
      "correct": false
     }
    ],
    "num": 51
   },
   {
    "question": "К сооружениям относятся",
    "options": [
     {
      "text": "Телевизионная башня, мосты, плотины",
      "correct": true
     },
     {
      "text": "Жилой, магазин, театр",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный , смешанный",
      "correct": false
     },
     {
      "text": "Поликлиника, больница, колледж",
      "correct": false
     }
    ],
    "num": 52
   },
   {
    "question": "Стены воспринимают нагрузку от перекрытий и крыши здания и передают их вместе с собственным весом на фундамент",
    "options": [
     {
      "text": "самонесущие",
      "correct": false
     },
     {
      "text": "навесные",
      "correct": false
     },
     {
      "text": "несущие",
      "correct": true
     },
     {
      "text": "перегородки",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 53
   },
   {
    "question": "Расстояние между продольными осями здания",
    "options": [
     {
      "text": "пролет",
      "correct": true
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "колонны",
      "correct": false
     }
    ],
    "num": 54
   },
   {
    "question": "Расстояние между поперечными осями здания",
    "options": [
     {
      "text": "шаг",
      "correct": true
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "колонны",
      "correct": false
     }
    ],
    "num": 55
   },
   {
    "question": "расстояние от уровня пола нижележащего этажа до уровня пола вышележащего этажа",
    "options": [
     {
      "text": "высота этажа",
      "correct": true
     },
     {
      "text": "дверь",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "колонны",
      "correct": false
     }
    ],
    "num": 56
   },
   {
    "question": "По этажности здания бывают",
    "options": [
     {
      "text": "Малоэтажные, средней этажности, высотные здания",
      "correct": true
     },
     {
      "text": "Каркасный , смешанный, средней этажности",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный, средней этажности, высотные здания",
      "correct": false
     },
     {
      "text": "Бескаркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный , с неполным каркасом",
      "correct": false
     }
    ],
    "num": 57
   },
   {
    "question": "Фундаменты по назначению подразделяются",
    "options": [
     {
      "text": "Ленточный, свайный, плитный, стаканного типа",
      "correct": true
     },
     {
      "text": "Каркасный, смешанный, бескаркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный, свайный",
      "correct": false
     },
     {
      "text": "Бескаркасный, смешанный, стаканного типа",
      "correct": false
     },
     {
      "text": "Бескаркасный, с неполным каркасом",
      "correct": false
     }
    ],
    "num": 58
   },
   {
    "question": "Что такое основание здания?",
    "options": [
     {
      "text": "массив грунта, расположенный под фундаментом",
      "correct": true
     },
     {
      "text": "принятая схема сборных элементов",
      "correct": false
     },
     {
      "text": "чердачные железобетонные крыши",
      "correct": false
     },
     {
      "text": "покрытия раздельного пола",
      "correct": false
     },
     {
      "text": "звукоизоляционный пол беспустотных полов",
      "correct": false
     }
    ],
    "num": 59
   },
   {
    "question": "Ко второй степени долговечности относят здания, срок службы которых составляет не менее.,.",
    "options": [
     {
      "text": "более100 лет",
      "correct": false
     },
     {
      "text": "50-100 лет",
      "correct": true
     },
     {
      "text": "50 лет",
      "correct": false
     },
     {
      "text": "20-50 лет",
      "correct": false
     },
     {
      "text": "75лет",
      "correct": false
     }
    ],
    "num": 60
   },
   {
    "question": "Основанием под полы из линолеума служит",
    "options": [
     {
      "text": "выравнивающая стяжка",
      "correct": true
     },
     {
      "text": "лаги",
      "correct": false
     },
     {
      "text": "плита перекрытия",
      "correct": false
     },
     {
      "text": "утеплитель",
      "correct": false
     },
     {
      "text": "гидроизоляция",
      "correct": false
     }
    ],
    "num": 61
   },
   {
    "question": "Длина блока ФБС 24.6.6?",
    "options": [
     {
      "text": "2400 мм",
      "correct": true
     },
     {
      "text": "7000 мм",
      "correct": false
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "9000 мм",
      "correct": false
     },
     {
      "text": "5000 мм",
      "correct": false
     }
    ],
    "num": 62
   },
   {
    "question": "Какова ширина блока ФБС 12.6.6?",
    "options": [
     {
      "text": "600 мм",
      "correct": true
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": false
     },
     {
      "text": "1900 мм",
      "correct": false
     },
     {
      "text": "1800 мм",
      "correct": false
     }
    ],
    "num": 63
   },
   {
    "question": "Для чего используется блок ФБС?",
    "options": [
     {
      "text": "Для стен музея",
      "correct": false
     },
     {
      "text": "Для возведения фундаментов",
      "correct": true
     },
     {
      "text": "Для отделочных работ",
      "correct": false
     },
     {
      "text": "Для утепления здания",
      "correct": false
     },
     {
      "text": "Для декоративных целей",
      "correct": false
     }
    ],
    "num": 64
   },
   {
    "question": "Чем блок ФБС 12.4.6 отличается от блока ФБС 24.4.6?",
    "options": [
     {
      "text": "Длиной",
      "correct": true
     },
     {
      "text": "Шириной",
      "correct": false
     },
     {
      "text": "Высотой",
      "correct": false
     },
     {
      "text": "Материалом изготовления",
      "correct": false
     },
     {
      "text": "Формой",
      "correct": false
     }
    ],
    "num": 65
   },
   {
    "question": "Какова длина блока ФБС 9.4.6?",
    "options": [
     {
      "text": "900 мм",
      "correct": true
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": false
     },
     {
      "text": "1600 мм",
      "correct": false
     },
     {
      "text": "2400 мм",
      "correct": false
     }
    ],
    "num": 66
   },
   {
    "question": "Грузоподеъмность грузовых лифтов",
    "options": [
     {
      "text": "500-5000кг",
      "correct": true
     },
     {
      "text": "400-4400 кг",
      "correct": false
     },
     {
      "text": "300-3300 кг",
      "correct": false
     },
     {
      "text": "600-6600 кг",
      "correct": false
     },
     {
      "text": "700-7700 кг",
      "correct": false
     }
    ],
    "num": 67
   },
   {
    "question": "Ширина площадки перед лифтом для пассажирских лифтов грузоподъемностью 400 кг должна быть не менее",
    "options": [
     {
      "text": "1,2 м",
      "correct": true
     },
     {
      "text": "2,1 м",
      "correct": false
     },
     {
      "text": "2,2 м",
      "correct": false
     },
     {
      "text": "2,3 м",
      "correct": false
     },
     {
      "text": "2,4 м",
      "correct": false
     }
    ],
    "num": 68
   },
   {
    "question": "От чего зависит количество лифтов и их грузоподъемность в здании",
    "options": [
     {
      "text": "от назначения и функциональных особенностей здания",
      "correct": true
     },
     {
      "text": "от применения в общественных зданиях",
      "correct": false
     },
     {
      "text": "от вида пола, стен, виды полов и виды стен",
      "correct": false
     },
     {
      "text": "от гражданских зданиях повышенной этажности",
      "correct": false
     },
     {
      "text": "отнижнего слоя рулонной кровли",
      "correct": false
     }
    ],
    "num": 69
   },
   {
    "question": "Как обозначается многопустотная плита перекрытия в проектной документации?",
    "options": [
     {
      "text": "ПК",
      "correct": true
     },
     {
      "text": "ПП",
      "correct": false
     },
     {
      "text": "ПТ",
      "correct": false
     },
     {
      "text": "МПП",
      "correct": false
     },
     {
      "text": "ПС",
      "correct": false
     }
    ],
    "num": 70
   },
   {
    "question": "Какова стандартная ширина многопустотной плиты перекрытия?",
    "options": [
     {
      "text": "1000 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": true
     },
     {
      "text": "2000 мм",
      "correct": false
     },
     {
      "text": "3000 мм",
      "correct": false
     },
     {
      "text": "4000 мм",
      "correct": false
     }
    ],
    "num": 71
   },
   {
    "question": "стационарный подъемник периодического действиядля организации сообщения между этажами и используемый для поднятия людей и грузов",
    "options": [
     {
      "text": "лифт",
      "correct": true
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "стены",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "кровля",
      "correct": false
     }
    ],
    "num": 72
   },
   {
    "question": "Какое назначение у сплошных плит покрытия?",
    "options": [
     {
      "text": "Для утепления здания, фасада",
      "correct": false
     },
     {
      "text": "Для устройства межэтажных перекрытий",
      "correct": true
     },
     {
      "text": "Для несущих стен",
      "correct": false
     },
     {
      "text": "Для облицовки фасадов",
      "correct": false
     },
     {
      "text": "Для декоративных целей",
      "correct": false
     }
    ],
    "num": 73
   },
   {
    "question": "Какая марка бетона чаще всего используется для плит перекрытия?",
    "options": [
     {
      "text": "B40",
      "correct": false
     },
     {
      "text": "В10",
      "correct": false
     },
     {
      "text": "B25",
      "correct": true
     },
     {
      "text": "B30",
      "correct": false
     },
     {
      "text": "B20",
      "correct": false
     }
    ],
    "num": 74
   },
   {
    "question": "Какова стандартная длина плиты перекрытия ПК 57-15-8?",
    "options": [
     {
      "text": "5.7 м",
      "correct": true
     },
     {
      "text": "15 м",
      "correct": false
     },
     {
      "text": "8 м",
      "correct": false
     },
     {
      "text": "1.5 м",
      "correct": false
     },
     {
      "text": "0.57 м",
      "correct": false
     }
    ],
    "num": 75
   },
   {
    "question": "Какая из перечисленных характеристик относится к пустотным плитам перекрытия?",
    "options": [
     {
      "text": "Высокая теплопроводность",
      "correct": false
     },
     {
      "text": "Отсутствие звукоизоляции",
      "correct": false
     },
     {
      "text": "Снижение массы конструкции за счет пустот",
      "correct": true
     },
     {
      "text": "Увеличенная ширина по сравнению со сплошными плитами",
      "correct": false
     },
     {
      "text": "Повышенная пожароустойчивость",
      "correct": false
     }
    ],
    "num": 76
   },
   {
    "question": "Что такое проект?",
    "options": [
     {
      "text": "комплект технических документов, содержащий чертежи, расчеты, макеты, описания с обоснованием принятых решений",
      "correct": true
     },
     {
      "text": "общественные здания для временного пребывания людей связи с осуществлением в них различных функциональных процессов",
      "correct": false
     },
     {
      "text": "функциональная и технологическая схема, представляющая собой условное графическое изображение всех помещений",
      "correct": false
     },
     {
      "text": "рационально запроектированные наружные ограждающие конструкции",
      "correct": false
     },
     {
      "text": "величина основных теплофизических характеристик строительных материалов",
      "correct": false
     }
    ],
    "num": 77
   },
   {
    "question": "Два основных разделов процесса построения здания",
    "options": [
     {
      "text": "проектирование и возведение",
      "correct": true
     },
     {
      "text": "геодезический план участка",
      "correct": false
     },
     {
      "text": "топогрофический и эскизный проект",
      "correct": false
     },
     {
      "text": "односкатная и двускатная крыша",
      "correct": false
     },
     {
      "text": "ендова и щипец",
      "correct": false
     }
    ],
    "num": 78
   },
   {
    "question": "что такое лифт?",
    "options": [
     {
      "text": "стационарный подъемник периодического действиядля организации сообщения между этажами и используемый для поднятия людей и грузов",
      "correct": true
     },
     {
      "text": "общественные здания для временного пребывания людей связи с осуществлением в них различных функциональных процессов",
      "correct": false
     },
     {
      "text": "функциональная и технологическая схема, представляющая собой условное графическое изображение всех помещений",
      "correct": false
     },
     {
      "text": "рационально запроектированные наружные ограждающие конструкции",
      "correct": false
     },
     {
      "text": "величина основных теплофизических характеристик строительных материалов",
      "correct": false
     }
    ],
    "num": 79
   },
   {
    "question": "движущая лестница, расположенная под углом 30⁰ и предназначенная для организации движения людей с одного уровня на другой",
    "options": [
     {
      "text": "эскалатор",
      "correct": true
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "дверь",
      "correct": false
     }
    ],
    "num": 80
   },
   {
    "question": "Размер стандартного кирпича",
    "options": [
     {
      "text": "250х120х65",
      "correct": true
     },
     {
      "text": "120х120х65",
      "correct": false
     },
     {
      "text": "250х250х65",
      "correct": false
     },
     {
      "text": "250х250х120",
      "correct": false
     },
     {
      "text": "120х65х65",
      "correct": false
     }
    ],
    "num": 81
   },
   {
    "question": "Чем отличается лоджия от балкона",
    "options": [
     {
      "text": "наличием боковых стен",
      "correct": true
     },
     {
      "text": "врезные замки и задвижки",
      "correct": false
     },
     {
      "text": "полотна щитовых дверей",
      "correct": false
     },
     {
      "text": "наличие кровли",
      "correct": false
     },
     {
      "text": "наличие труб",
      "correct": false
     },
     {
      "text": "наличие сетей",
      "correct": false
     }
    ],
    "num": 82
   },
   {
    "question": "Какой элемент здания является несущей конструкцией?",
    "options": [
     {
      "text": "Перегородка",
      "correct": false
     },
     {
      "text": "Окно",
      "correct": false
     },
     {
      "text": "Колонна",
      "correct": true
     },
     {
      "text": "Утеплитель",
      "correct": false
     },
     {
      "text": "Декоративный фасад",
      "correct": false
     }
    ],
    "num": 83
   },
   {
    "question": "Что относится к конструкциям покрытия здания?",
    "options": [
     {
      "text": "Фасад",
      "correct": false
     },
     {
      "text": "Кровля",
      "correct": true
     },
     {
      "text": "Межэтажная плита",
      "correct": false
     },
     {
      "text": "Несущие стены",
      "correct": false
     },
     {
      "text": "Плиты перекрытия",
      "correct": false
     }
    ],
    "num": 84
   },
   {
    "question": "Наземные конструкции, предназначенные для размещения помещений, таких как жилые, учебные, рабочие и другие",
    "options": [
     {
      "text": "Здание",
      "correct": true
     },
     {
      "text": "Окно",
      "correct": false
     },
     {
      "text": "Фундамент",
      "correct": false
     },
     {
      "text": "Потолок",
      "correct": false
     },
     {
      "text": "Дверь",
      "correct": false
     }
    ],
    "num": 85
   },
   {
    "question": "Какая функция у наружней стены",
    "options": [
     {
      "text": "Только несущая",
      "correct": false
     },
     {
      "text": "Только тепловая изоляция",
      "correct": false
     },
     {
      "text": "Несущая",
      "correct": true
     },
     {
      "text": "Декоративная",
      "correct": false
     },
     {
      "text": "Огнезащитная",
      "correct": false
     }
    ],
    "num": 86
   },
   {
    "question": "Какой из перечисленных элементов относится к горизонтальным конструкци",
    "options": [
     {
      "text": "Колонна",
      "correct": false
     },
     {
      "text": "Балка",
      "correct": true
     },
     {
      "text": "Лестничный марш",
      "correct": false
     },
     {
      "text": "Вертикальная стойка",
      "correct": false
     },
     {
      "text": "Стена",
      "correct": false
     }
    ],
    "num": 87
   },
   {
    "question": "Какова основная функция фундамента?",
    "options": [
     {
      "text": "Устойчивость кровли",
      "correct": false
     },
     {
      "text": "Передача нагрузки от здания на грунт",
      "correct": true
     },
     {
      "text": "Разделение помещений",
      "correct": false
     },
     {
      "text": "Снижение теплопотерь",
      "correct": false
     },
     {
      "text": "Пол красить",
      "correct": false
     }
    ],
    "num": 88
   },
   {
    "question": "ригель в конструкциях здания",
    "options": [
     {
      "text": "Элемент крыши",
      "correct": false
     },
     {
      "text": "Горизонтальный элемент каркаса",
      "correct": true
     },
     {
      "text": "Уклон кровли",
      "correct": false
     },
     {
      "text": "Вертикальная стойка",
      "correct": false
     },
     {
      "text": "Перемычка",
      "correct": false
     }
    ],
    "num": 89
   },
   {
    "question": "Что такое здание?",
    "options": [
     {
      "text": "Древнее сооружение, построенное из камня и бутового камня",
      "correct": false
     },
     {
      "text": "Сооружение, предназначенное для размещения людей или различных функций",
      "correct": true
     },
     {
      "text": "Открытая площадка для проведения мероприятий, акций, скидок",
      "correct": false
     },
     {
      "text": "Только жилое строение",
      "correct": false
     },
     {
      "text": "Сооружение, предназначенное исключительно для хранения продуктов и сырья",
      "correct": false
     }
    ],
    "num": 90
   },
   {
    "question": "Какая из характеристик относится к зданиям жилого назначения?",
    "options": [
     {
      "text": "Больница",
      "correct": false
     },
     {
      "text": "Школа",
      "correct": false
     },
     {
      "text": "Жилой дом",
      "correct": true
     },
     {
      "text": "Завод",
      "correct": false
     },
     {
      "text": "Склад",
      "correct": false
     }
    ],
    "num": 91
   },
   {
    "question": "К какому типу зданий относится офисный центр?",
    "options": [
     {
      "text": "Здание технического назначения",
      "correct": false
     },
     {
      "text": "Здание жилого назначения",
      "correct": false
     },
     {
      "text": "Здание для производства",
      "correct": false
     },
     {
      "text": "Здание для общественного пользования",
      "correct": true
     },
     {
      "text": "Здание спортивного назначения",
      "correct": false
     }
    ],
    "num": 92
   },
   {
    "question": "Что является основным назначением зданий для технического назначения?",
    "options": [
     {
      "text": "Обеспечение комфортного проживания",
      "correct": false
     },
     {
      "text": "Поддерживание материальных потребностей",
      "correct": false
     },
     {
      "text": "Обслуживание производственных процессов или инфраструктуры",
      "correct": true
     },
     {
      "text": "Учебные цели",
      "correct": false
     },
     {
      "text": "Публикации культурных мероприятий",
      "correct": false
     }
    ],
    "num": 93
   },
   {
    "question": "Что из перечисленного является зданием для временного проживания?",
    "options": [
     {
      "text": "Гостиница",
      "correct": true
     },
     {
      "text": "Школа",
      "correct": false
     },
     {
      "text": "Торговый центр",
      "correct": false
     },
     {
      "text": "Спортивный комплекс",
      "correct": false
     },
     {
      "text": "Продуктовый магазин",
      "correct": false
     }
    ],
    "num": 94
   },
   {
    "question": "Какая категория зданий предназначена для удовлетворения материальных потребностей?",
    "options": [
     {
      "text": "Театры",
      "correct": false
     },
     {
      "text": "Технические здания",
      "correct": false
     },
     {
      "text": "Склады и магазины",
      "correct": true
     },
     {
      "text": "Организации",
      "correct": false
     },
     {
      "text": "Офисные здания",
      "correct": false
     }
    ],
    "num": 95
   },
   {
    "question": "Здание для общественного пользования",
    "options": [
     {
      "text": "Птицефабрика",
      "correct": false
     },
     {
      "text": "Завод",
      "correct": false
     },
     {
      "text": "Станция",
      "correct": false
     },
     {
      "text": "Библиотека",
      "correct": true
     },
     {
      "text": "Склад",
      "correct": false
     }
    ],
    "num": 96
   },
   {
    "question": "Какой тип зданий используется для организации учебного процесса?",
    "options": [
     {
      "text": "Школа",
      "correct": true
     },
     {
      "text": "Дом отдыха",
      "correct": false
     },
     {
      "text": "Производственный цех",
      "correct": false
     },
     {
      "text": "Кинотеатр",
      "correct": false
     },
     {
      "text": "Торговый центр",
      "correct": false
     }
    ],
    "num": 97
   },
   {
    "question": "Какое здание не предназначено для проживания?",
    "options": [
     {
      "text": "Общежитие",
      "correct": false
     },
     {
      "text": "Школа",
      "correct": true
     },
     {
      "text": "Коттедж",
      "correct": false
     },
     {
      "text": "Дома для престарелых",
      "correct": false
     },
     {
      "text": "Пансионат",
      "correct": false
     }
    ],
    "num": 98
   },
   {
    "question": "Отличительная особенность здания технического назначения",
    "options": [
     {
      "text": "Оборудование для образовательных целей",
      "correct": false
     },
     {
      "text": "Функционирование в рамках производственного процесса",
      "correct": true
     },
     {
      "text": "Наличие жилых помещений",
      "correct": false
     },
     {
      "text": "Обслуживание спортивных мероприятий",
      "correct": false
     },
     {
      "text": "Назначение для отдыха",
      "correct": false
     }
    ],
    "num": 99
   },
   {
    "question": "Площадь помещения",
    "options": [
     {
      "text": "Объем всех помещений",
      "correct": false
     },
     {
      "text": "Суммарная площадь всех этажей",
      "correct": false
     },
     {
      "text": "Объем помещения, включая стены",
      "correct": false
     },
     {
      "text": "Суммарная площадь всех стен",
      "correct": false
     },
     {
      "text": "Площадь поверхности пола помещения",
      "correct": true
     }
    ],
    "num": 100
   },
   {
    "question": "Как вычисляется площадь прямоугольного помещения?",
    "options": [
     {
      "text": "Умножением длины на ширину",
      "correct": true
     },
     {
      "text": "Сложением длины и ширины",
      "correct": false
     },
     {
      "text": "Сложением длины на высоту",
      "correct": false
     },
     {
      "text": "Делением длины на высоту и ширину",
      "correct": false
     },
     {
      "text": "Делением длины на ширину",
      "correct": false
     }
    ],
    "num": 101
   },
   {
    "question": "Какая единица измерения используется для площади помещений?",
    "options": [
     {
      "text": "Литры",
      "correct": false
     },
     {
      "text": "Метр",
      "correct": false
     },
     {
      "text": "Квадратный метр",
      "correct": true
     },
     {
      "text": "Килограмм",
      "correct": false
     },
     {
      "text": "Метр в кубе",
      "correct": false
     }
    ],
    "num": 102
   },
   {
    "question": "Единица измерения объема помещения",
    "options": [
     {
      "text": "Литры",
      "correct": false
     },
     {
      "text": "Граммы",
      "correct": false
     },
     {
      "text": "Тонна",
      "correct": false
     },
     {
      "text": "Килограмм",
      "correct": false
     },
     {
      "text": "Метр в кубе",
      "correct": true
     }
    ],
    "num": 103
   },
   {
    "question": "Как называется площадь всех помещений здания, включая внутренние стены, перегородки и двери?",
    "options": [
     {
      "text": "Площадь жилая",
      "correct": false
     },
     {
      "text": "Полезная площадь",
      "correct": false
     },
     {
      "text": "Общая площадь",
      "correct": true
     },
     {
      "text": "Кухонная площадь",
      "correct": false
     },
     {
      "text": "Килограммы, тонны",
      "correct": false
     }
    ],
    "num": 104
   },
   {
    "question": "Что такое полезная площадь помещения?",
    "options": [
     {
      "text": "Площадь, занятую перегородками и стенами",
      "correct": false
     },
     {
      "text": "Площадь, свободную от мебели и оборудования",
      "correct": false
     },
     {
      "text": "Площадь, исключая стены, перегородки и несущие элементы",
      "correct": true
     },
     {
      "text": "Площадь только пола",
      "correct": false
     },
     {
      "text": "Площадь всех окон в помещении",
      "correct": false
     }
    ],
    "num": 105
   },
   {
    "question": "Если длина помещения составляет 8 метров, а ширина — 6 метров, какова его площадь?",
    "options": [
     {
      "text": "48 кв. м",
      "correct": true
     },
     {
      "text": "15 кв. м",
      "correct": false
     },
     {
      "text": "19 кв. м",
      "correct": false
     },
     {
      "text": "17 кв. м",
      "correct": false
     },
     {
      "text": "47 кв. м",
      "correct": false
     }
    ],
    "num": 106
   },
   {
    "question": "Какая площадь называется \"жилая\"?",
    "options": [
     {
      "text": "Площадь, которая не включает в себя ванные комнаты и туалеты",
      "correct": false
     },
     {
      "text": "Площадь, которая включает только жилые комнаты",
      "correct": true
     },
     {
      "text": "Площадь, включая коридоры и лестницы",
      "correct": false
     },
     {
      "text": "Площадь только ванной комнаты",
      "correct": false
     },
     {
      "text": "Площадь, включая балкон",
      "correct": false
     }
    ],
    "num": 107
   },
   {
    "question": "Что из следующего является примером измерения площади?",
    "options": [
     {
      "text": "Сколько дверей в комнате",
      "correct": false
     },
     {
      "text": "Сколько окон в комнате",
      "correct": false
     },
     {
      "text": "Количество метров в длину и ширину комнаты",
      "correct": true
     },
     {
      "text": "Сколько человек помещается в комнате",
      "correct": false
     },
     {
      "text": "Сколько мебели помещается в комнате",
      "correct": false
     }
    ],
    "num": 108
   },
   {
    "question": "Если помещение имеет форму круга, как вычислить его площадь?",
    "options": [
     {
      "text": "Умножить диаметр на высоту",
      "correct": false
     },
     {
      "text": "Умножить радиус на 2",
      "correct": false
     },
     {
      "text": "Умножить радиус на радиус и умножить на число Пи (π)",
      "correct": true
     },
     {
      "text": "Умножить диаметр на число Пи (π)",
      "correct": false
     },
     {
      "text": "Умножить диаметр на высоту и разделить на 2",
      "correct": false
     }
    ],
    "num": 109
   },
   {
    "question": "Что такое площадь внешней стороны стены?",
    "options": [
     {
      "text": "Количество площади внутреннего пространства",
      "correct": false
     },
     {
      "text": "Количество площади всех дверей и окон",
      "correct": false
     },
     {
      "text": "Площадь наружных стен здания",
      "correct": true
     },
     {
      "text": "Объем только фасада здания",
      "correct": false
     },
     {
      "text": "Объем чердака",
      "correct": false
     }
    ],
    "num": 110
   },
   {
    "question": "Длина помещения 6 метров, а ширина — 4 метров, какова его площадь?",
    "options": [
     {
      "text": "24 кв. м",
      "correct": true
     },
     {
      "text": "15 кв. м",
      "correct": false
     },
     {
      "text": "13 кв. м",
      "correct": false
     },
     {
      "text": "11 кв. м",
      "correct": false
     },
     {
      "text": "45 кв. м",
      "correct": false
     }
    ],
    "num": 111
   },
   {
    "question": "Что такое фундамент здания?",
    "options": [
     {
      "text": "Верхняя часть здания, поддерживающая крышу",
      "correct": false
     },
     {
      "text": "Строение, предназначенное для разделения помещений",
      "correct": false
     },
     {
      "text": "Нижняя часть здания, передающая нагрузку на землю",
      "correct": true
     },
     {
      "text": "Строение, обеспечивающий теплоизоляцию",
      "correct": false
     },
     {
      "text": "Верхняя конструкция, поддерживающая двери и окна",
      "correct": false
     }
    ],
    "num": 112
   },
   {
    "question": "Какой тип фундамента используется для зданий с тяжелыми стенами и перекрытиями?",
    "options": [
     {
      "text": "Ленточный фундамент",
      "correct": false
     },
     {
      "text": "Свайный фундамент",
      "correct": false
     },
     {
      "text": "Плитный фундамент",
      "correct": true
     },
     {
      "text": "Столбчатый фундамент",
      "correct": false
     },
     {
      "text": "Ленточно-полусвайный фундамент",
      "correct": false
     }
    ],
    "num": 113
   },
   {
    "question": "Какая роль плиты перекрытия в строительстве здания?",
    "options": [
     {
      "text": "Защищает стены от дождя",
      "correct": false
     },
     {
      "text": "Осуществляет и поддерживает крышу",
      "correct": false
     },
     {
      "text": "Создает горизонтальные перекрытия между этажами",
      "correct": true
     },
     {
      "text": "Осуществляет теплоизоляцию",
      "correct": false
     },
     {
      "text": "Защищает фасад здания",
      "correct": false
     }
    ],
    "num": 114
   },
   {
    "question": "Основной материал для плит перекрытия",
    "options": [
     {
      "text": "Песок",
      "correct": false
     },
     {
      "text": "Щебень",
      "correct": false
     },
     {
      "text": "Сталь",
      "correct": false
     },
     {
      "text": "Железобетон",
      "correct": true
     },
     {
      "text": "Вода",
      "correct": false
     }
    ],
    "num": 115
   },
   {
    "question": "Какой из следующих типов фундаментов является наиболее распространённым для многоэтажных зданий?",
    "options": [
     {
      "text": "Ленточный фундамент",
      "correct": false
     },
     {
      "text": "Плитный фундамент",
      "correct": true
     },
     {
      "text": "Свайный фундамент",
      "correct": false
     },
     {
      "text": "Столбчатый фундамент",
      "correct": false
     },
     {
      "text": "Ленточно-рельсовый фундамент",
      "correct": false
     }
    ],
    "num": 116
   },
   {
    "question": "Преимущество плитного фундамента",
    "options": [
     {
      "text": "Отсутствие хорошей теплоизоляции",
      "correct": false
     },
     {
      "text": "Способность выдерживать большие нагрузки",
      "correct": true
     },
     {
      "text": "Легкость в строительстве",
      "correct": false
     },
     {
      "text": "Отсутствие необходимости в дополнительных строительных материалах",
      "correct": false
     },
     {
      "text": "Легкость в ремонте",
      "correct": false
     }
    ],
    "num": 117
   },
   {
    "question": "Что влияет на выбор типа фундамента для конкретного здания?",
    "options": [
     {
      "text": "Тип, размер дверей и окон, и отделка, используемых в здании",
      "correct": false
     },
     {
      "text": "Тип покрытия крыши",
      "correct": false
     },
     {
      "text": "Вес и тип строительных материалов, используемых в здании",
      "correct": true
     },
     {
      "text": "Наличие стен в здании",
      "correct": false
     },
     {
      "text": "Наличие лестницы в здании",
      "correct": false
     }
    ],
    "num": 118
   },
   {
    "question": "Какая из характеристик плит перекрытия важна для обеспечения прочности здания?",
    "options": [
     {
      "text": "Низкая стоимость",
      "correct": false
     },
     {
      "text": "Толщина и армирование",
      "correct": true
     },
     {
      "text": "Отсутствие цвета и формы",
      "correct": false
     },
     {
      "text": "Наличие вентиляционных отверстий",
      "correct": false
     },
     {
      "text": "Отсутствие подоконников",
      "correct": false
     }
    ],
    "num": 119
   },
   {
    "question": "Какой фундамент подходит для зданий, расположенных на участках с высоким уровнем грунтовых вод?",
    "options": [
     {
      "text": "Столбчатый фундамент",
      "correct": false
     },
     {
      "text": "Ленточный фундамент",
      "correct": false
     },
     {
      "text": "Плитный фундамент с гидроизоляцией",
      "correct": true
     },
     {
      "text": "Свайный фундамент",
      "correct": false
     },
     {
      "text": "Ленточно-каменный фундамент",
      "correct": false
     }
    ],
    "num": 120
   },
   {
    "question": "Обеспечение установленного температурно-влажностного режима в помещениях соответствует требованиям.",
    "options": [
     {
      "text": "теплоизоляции",
      "correct": true
     },
     {
      "text": "прочности",
      "correct": false
     },
     {
      "text": "постройки",
      "correct": false
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "долговечности",
      "correct": false
     }
    ],
    "num": 121
   },
   {
    "question": "К зданиям І степени долговечности относятся сооружения, срок службы которых составляет не менее...",
    "options": [
     {
      "text": "100 лет",
      "correct": true
     },
     {
      "text": "5 лет",
      "correct": false
     },
     {
      "text": "50 лет",
      "correct": false
     },
     {
      "text": "20 лет",
      "correct": false
     },
     {
      "text": "75лет",
      "correct": false
     }
    ],
    "num": 122
   },
   {
    "question": "Класс огнестойкости здания с каменными конструкциями.",
    "options": [
     {
      "text": "I-III",
      "correct": true
     },
     {
      "text": "V",
      "correct": false
     },
     {
      "text": "П",
      "correct": false
     },
     {
      "text": "VII",
      "correct": false
     },
     {
      "text": "VI",
      "correct": false
     }
    ],
    "num": 123
   },
   {
    "question": "Класс здания классифицируются на",
    "options": [
     {
      "text": "IV класса",
      "correct": true
     },
     {
      "text": "III класса",
      "correct": false
     },
     {
      "text": "V классов",
      "correct": false
     },
     {
      "text": "Х классов",
      "correct": false
     },
     {
      "text": "П класса",
      "correct": false
     }
    ],
    "num": 124
   },
   {
    "question": "Здания и сооружения классифицируются по назначению на:",
    "options": [
     {
      "text": "Гражданские, промышленные, сельскохозяйственные",
      "correct": true
     },
     {
      "text": "Жилые, общественные, промышленные",
      "correct": false
     },
     {
      "text": "Общественные, промышленные, жилые",
      "correct": false
     },
     {
      "text": "Общественные, промышленные",
      "correct": false
     },
     {
      "text": "Гражданские, промышленные",
      "correct": false
     }
    ],
    "num": 125
   },
   {
    "question": "Проникновение прямых солнечных лучей в помещение называется.",
    "options": [
     {
      "text": "инсоляция",
      "correct": true
     },
     {
      "text": "вентиляция",
      "correct": false
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "жилые",
      "correct": false
     },
     {
      "text": "пароизоляция",
      "correct": false
     }
    ],
    "num": 126
   },
   {
    "question": "Совокупность здания своему назначению отражает",
    "options": [
     {
      "text": "функциональные требования",
      "correct": true
     },
     {
      "text": "глобальные требования",
      "correct": false
     },
     {
      "text": "индустриальные требования",
      "correct": false
     },
     {
      "text": "вентиляционные требования",
      "correct": false
     },
     {
      "text": "погодные требования",
      "correct": false
     }
    ],
    "num": 127
   },
   {
    "question": "К жилым зданиям относятся",
    "options": [
     {
      "text": "здания для постоянного или временного проживания",
      "correct": true
     },
     {
      "text": "здания для размещения различных производств",
      "correct": false
     },
     {
      "text": "здания для сельскохозяйственных нужд",
      "correct": false
     },
     {
      "text": "здания для социального обслуживания населения",
      "correct": false
     },
     {
      "text": "здания для общества",
      "correct": false
     }
    ],
    "num": 128
   },
   {
    "question": "Часть пространства здания между двумя горизонтальными перекрытиями, между полом и потолком",
    "options": [
     {
      "text": "Этаж",
      "correct": true
     },
     {
      "text": "Секции",
      "correct": false
     },
     {
      "text": "Комнаты",
      "correct": false
     },
     {
      "text": "Блоки",
      "correct": false
     },
     {
      "text": "Коридоры",
      "correct": false
     }
    ],
    "num": 129
   },
   {
    "question": "При пробивке проёма в кирпичной стене необходимо предусмотреть",
    "options": [
     {
      "text": "перемычки",
      "correct": true
     },
     {
      "text": "панели",
      "correct": false
     },
     {
      "text": "блоки",
      "correct": false
     },
     {
      "text": "оконные блоки",
      "correct": false
     },
     {
      "text": "деформационные швы",
      "correct": false
     }
    ],
    "num": 130
   },
   {
    "question": "Как называется фундамент, выполненный в виде монолитной железобетонной плиты, устраиваемый под всей площадью здания называется",
    "options": [
     {
      "text": "сплошной",
      "correct": true
     },
     {
      "text": "столбчатый",
      "correct": false
     },
     {
      "text": "блочный",
      "correct": false
     },
     {
      "text": "панель",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     }
    ],
    "num": 131
   },
   {
    "question": "Места, оставляемые под последующий монтаж окон и дверей",
    "options": [
     {
      "text": "проем",
      "correct": true
     },
     {
      "text": "перемычка",
      "correct": false
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "цоколь",
      "correct": false
     },
     {
      "text": "простенок",
      "correct": false
     }
    ],
    "num": 132
   },
   {
    "question": "Вертикальная конструктивнсоть здания, отделяющие помещение от внешней среды",
    "options": [
     {
      "text": "ограждающие стены",
      "correct": true
     },
     {
      "text": "совмещающие помещения",
      "correct": false
     },
     {
      "text": "комбинированные фундаменты",
      "correct": false
     },
     {
      "text": "несущие",
      "correct": false
     },
     {
      "text": "межпролетные",
      "correct": false
     }
    ],
    "num": 133
   },
   {
    "question": "Предотвращение намокания фундамента и его преждевременное разрушение, необходимо провести комплекс защитных мероприятий.",
    "options": [
     {
      "text": "гидроизоляцию",
      "correct": true
     },
     {
      "text": "теплоизоляцию",
      "correct": false
     },
     {
      "text": "звукоизоляцию",
      "correct": false
     },
     {
      "text": "пароизоляцию",
      "correct": false
     },
     {
      "text": "светоизоляцию",
      "correct": false
     }
    ],
    "num": 134
   },
   {
    "question": "Стандартный размер силикатного кирпича",
    "options": [
     {
      "text": "250х120х65 мм",
      "correct": true
     },
     {
      "text": "200х100х65 мм",
      "correct": false
     },
     {
      "text": "250х200х65 мм",
      "correct": false
     },
     {
      "text": "510х640х120 мм",
      "correct": false
     },
     {
      "text": "25х250х25мм",
      "correct": false
     }
    ],
    "num": 135
   },
   {
    "question": "Средняя толщина горизонтального шва в кладке",
    "options": [
     {
      "text": "12 мм",
      "correct": true
     },
     {
      "text": "20 мм",
      "correct": false
     },
     {
      "text": "40 мм",
      "correct": false
     },
     {
      "text": "10 мм",
      "correct": false
     },
     {
      "text": "30 мм",
      "correct": false
     }
    ],
    "num": 136
   },
   {
    "question": "Горизонтальные конструкции, разделяющие внутреннее пространство здания на этажи",
    "options": [
     {
      "text": "крыша",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "перекрытие",
      "correct": true
     }
    ],
    "num": 137
   },
   {
    "question": "Способы возведения бетонных и железобетонных конструкций",
    "options": [
     {
      "text": "сборные, монолитные",
      "correct": true
     },
     {
      "text": "каменные",
      "correct": false
     },
     {
      "text": "каменные, сборные",
      "correct": false
     },
     {
      "text": "сборно-монолитные, каменные",
      "correct": false
     },
     {
      "text": "каменные, монолитные",
      "correct": false
     }
    ],
    "num": 138
   },
   {
    "question": "Устройство свайных фундаментов",
    "options": [
     {
      "text": "при залегании в верхней части основания слабых грунтов",
      "correct": true
     },
     {
      "text": "в скальных грунтах",
      "correct": false
     },
     {
      "text": "в плотных грунтах",
      "correct": false
     },
     {
      "text": "в мерзлых грунтах",
      "correct": false
     },
     {
      "text": "в глинистых грунтах",
      "correct": false
     }
    ],
    "num": 139
   },
   {
    "question": "В балконе несущая конструкция является",
    "options": [
     {
      "text": "плита, защемленная в стену",
      "correct": true
     },
     {
      "text": "ригель",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "плита перекрытия",
      "correct": false
     },
     {
      "text": "балка",
      "correct": false
     }
    ],
    "num": 140
   },
   {
    "question": "Кирпичи, уложенные на растворе",
    "options": [
     {
      "text": "кладка",
      "correct": true
     },
     {
      "text": "забутка",
      "correct": false
     },
     {
      "text": "расшивка",
      "correct": false
     },
     {
      "text": "ложок",
      "correct": false
     },
     {
      "text": "перевязка",
      "correct": false
     }
    ],
    "num": 141
   },
   {
    "question": "Перегородки – это...",
    "options": [
     {
      "text": "Вертикальные не несущие ограждающие конструкции, разделяющие помещения",
      "correct": true
     },
     {
      "text": "С наклонной поверхностью кровли",
      "correct": false
     },
     {
      "text": "Несущая конструкция в балконе",
      "correct": false
     },
     {
      "text": "В верхней части основания слабых грунтов",
      "correct": false
     },
     {
      "text": "Окна, открывающиеся",
      "correct": false
     }
    ],
    "num": 142
   },
   {
    "question": "Классификация осей здания в плане",
    "options": [
     {
      "text": "Продольные и поперечные",
      "correct": true
     },
     {
      "text": "Размерные и не размерные",
      "correct": false
     },
     {
      "text": "Наклонная, не наклонная",
      "correct": false
     },
     {
      "text": "Подземная, надземная",
      "correct": false
     }
    ],
    "num": 143
   },
   {
    "question": "Воспринимает нагрузки от вышележащих конструкции и передающая их на основание",
    "options": [
     {
      "text": "фундамент",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     },
     {
      "text": "опора",
      "correct": false
     }
    ],
    "num": 144
   },
   {
    "question": "Балки с двумя опорами в чердачной крыше называются",
    "options": [
     {
      "text": "стропила",
      "correct": true
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "архитектура",
      "correct": false
     },
     {
      "text": "фасад",
      "correct": false
     },
     {
      "text": "стена",
      "correct": false
     }
    ],
    "num": 145
   },
   {
    "question": "Проступи и подступенки двухмаршевых лестниц имеют размер",
    "options": [
     {
      "text": "300* 150 мм",
      "correct": true
     },
     {
      "text": "150*150 мм",
      "correct": false
     },
     {
      "text": "300*300 мм",
      "correct": false
     },
     {
      "text": "250*250 мм",
      "correct": false
     },
     {
      "text": "250*150 мм",
      "correct": false
     }
    ],
    "num": 146
   },
   {
    "question": "Фундаменты, устраиваемые под несущие стены гражданских зданий:",
    "options": [
     {
      "text": "ленточные фундаменты",
      "correct": true
     },
     {
      "text": "фундаменты в здании",
      "correct": false
     },
     {
      "text": "отдельные фундаменты",
      "correct": false
     },
     {
      "text": "массивные фундаменты",
      "correct": false
     },
     {
      "text": "свайные фундаменты",
      "correct": false
     }
    ],
    "num": 147
   },
   {
    "question": "По конструктивному типу здания бывают",
    "options": [
     {
      "text": "Бескаркасный, каркасный, с неполным каркасом",
      "correct": true
     },
     {
      "text": "Каркасный, смешанный, промышленный",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный, смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный, с неполным каркасом",
      "correct": false
     }
    ],
    "num": 148
   },
   {
    "question": "Верхний элемент здания или сооружения, защищающий внутренние помещения от воздействий внешней среды",
    "options": [
     {
      "text": "крыша",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "перекрытие",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 149
   },
   {
    "question": "Ряд кирпичей, уложенных на наружную (фасадную) сторону стены, называют",
    "options": [
     {
      "text": "лицевая верста",
      "correct": true
     },
     {
      "text": "тычковый ряд",
      "correct": false
     },
     {
      "text": "ложковый ряд",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 150
   },
   {
    "question": "Часть стены между проёмами окон, дверей",
    "options": [
     {
      "text": "простенок",
      "correct": true
     },
     {
      "text": "цоколь",
      "correct": false
     },
     {
      "text": "проем",
      "correct": false
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "перемычка",
      "correct": false
     }
    ],
    "num": 151
   },
   {
    "question": "Проём или створ (несколько створов), закрывающих проём",
    "options": [
     {
      "text": "дверь",
      "correct": true
     },
     {
      "text": "плита",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "ригель",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     }
    ],
    "num": 152
   },
   {
    "question": "Отверстие в стене, двери, крыше, которое пропускает свет, а также может пропускать звук и иногда воздух",
    "options": [
     {
      "text": "Окно",
      "correct": true
     },
     {
      "text": "Дверь",
      "correct": false
     },
     {
      "text": "Здание",
      "correct": false
     },
     {
      "text": "Фундамент",
      "correct": false
     },
     {
      "text": "Колонны",
      "correct": false
     }
    ],
    "num": 153
   },
   {
    "question": "Телевизионная башня, мосты, плотины",
    "options": [
     {
      "text": "Жилой",
      "correct": false
     },
     {
      "text": "Бескаркасный",
      "correct": false
     },
     {
      "text": "Смешанный",
      "correct": false
     },
     {
      "text": "Поликлиника",
      "correct": false
     },
     {
      "text": "Сооружения",
      "correct": true
     }
    ],
    "num": 154
   },
   {
    "question": "Пролет это ...",
    "options": [
     {
      "text": "Расстояние между продольными осями здания дверь",
      "correct": true
     },
     {
      "text": "С наклонной поверхностью кровли",
      "correct": false
     },
     {
      "text": "Несущая конструкция в лоджии",
      "correct": false
     },
     {
      "text": "В верхней части основания слабых грунтов",
      "correct": false
     },
     {
      "text": "Окна, открывающиеся",
      "correct": false
     }
    ],
    "num": 155
   },
   {
    "question": "Какова длина блока ФБС 24.4.6?",
    "options": [
     {
      "text": "2400 мм",
      "correct": true
     },
     {
      "text": "700 мм",
      "correct": false
     },
     {
      "text": "1100 мм",
      "correct": false
     },
     {
      "text": "900 мм",
      "correct": false
     },
     {
      "text": "500 мм",
      "correct": false
     }
    ],
    "num": 156
   },
   {
    "question": "Классификация фундаментов",
    "options": [
     {
      "text": "Ленточный, свайный, плитный, стаканного типа",
      "correct": true
     },
     {
      "text": "Каркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный , с неполным каркасом",
      "correct": false
     }
    ],
    "num": 157
   },
   {
    "question": "Массив грунта, расположенный под фундаментом",
    "options": [
     {
      "text": "Основание здания",
      "correct": true
     },
     {
      "text": "Чердак здания",
      "correct": false
     },
     {
      "text": "Покрытия раздельного пола",
      "correct": false
     },
     {
      "text": "Звукоизоляционный пол",
      "correct": false
     },
     {
      "text": "Окно",
      "correct": false
     }
    ],
    "num": 158
   },
   {
    "question": "Какова ширина блока ФБС 24.4.6?",
    "options": [
     {
      "text": "400 мм",
      "correct": true
     },
     {
      "text": "1600 мм",
      "correct": false
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": false
     },
     {
      "text": "1900 мм",
      "correct": false
     }
    ],
    "num": 159
   },
   {
    "question": "Блок ФБС 12.4.6 чем отличается от блока ФБС 12.6.6?",
    "options": [
     {
      "text": "Длиной",
      "correct": false
     },
     {
      "text": "Шириной",
      "correct": true
     },
     {
      "text": "Высотой",
      "correct": false
     },
     {
      "text": "Материалом изготовления",
      "correct": false
     },
     {
      "text": "Формой",
      "correct": false
     }
    ],
    "num": 160
   },
   {
    "question": "Длина блока ФБС 9.6.6?",
    "options": [
     {
      "text": "900 мм",
      "correct": true
     },
     {
      "text": "1400 мм",
      "correct": false
     },
     {
      "text": "1200 мм",
      "correct": false
     },
     {
      "text": "1600 мм",
      "correct": false
     },
     {
      "text": "2400 мм",
      "correct": false
     }
    ],
    "num": 161
   },
   {
    "question": "что такое эскалатор",
    "options": [
     {
      "text": "движущая лестница, расположенная под углом 30⁰ и предназначенная для организации движения людей с одного уровня на другой",
      "correct": true
     },
     {
      "text": "размещение подсобных сельских хозяйств, предприятий, организаций и учреждений",
      "correct": false
     },
     {
      "text": "планировочная структура селитебной территории городских и сельских поселений",
      "correct": false
     },
     {
      "text": "покрытие садовых дорожек и площадок из четырех слоев",
      "correct": false
     },
     {
      "text": "стены каркасных зданий, укладываемые между подколонниками фундаментов",
      "correct": false
     }
    ],
    "num": 162
   },
   {
    "question": "Марка многопустотной плиты перекрытия",
    "options": [
     {
      "text": "ПК",
      "correct": true
     },
     {
      "text": "ПП",
      "correct": false
     },
     {
      "text": "ПТ",
      "correct": false
     },
     {
      "text": "МПП",
      "correct": false
     },
     {
      "text": "ПС",
      "correct": false
     }
    ],
    "num": 163
   },
   {
    "question": "Несущий элемент здания",
    "options": [
     {
      "text": "Перегородка",
      "correct": false
     },
     {
      "text": "Окно",
      "correct": false
     },
     {
      "text": "Стена",
      "correct": true
     },
     {
      "text": "Утеплитель",
      "correct": false
     },
     {
      "text": "Декоративный фасад",
      "correct": false
     }
    ],
    "num": 164
   },
   {
    "question": "Горизонтальная конструкция",
    "options": [
     {
      "text": "Колонна",
      "correct": false
     },
     {
      "text": "Балка",
      "correct": true
     },
     {
      "text": "Лестничный марш",
      "correct": false
     },
     {
      "text": "Вертикальная стойка",
      "correct": false
     },
     {
      "text": "Стена",
      "correct": false
     }
    ],
    "num": 165
   },
   {
    "question": "Фундамент выполняет функцию",
    "options": [
     {
      "text": "Устойчивость кровли",
      "correct": false
     },
     {
      "text": "Передача нагрузки от здания на грунт",
      "correct": true
     },
     {
      "text": "Разделение помещений",
      "correct": false
     },
     {
      "text": "Снижение теплопотерь",
      "correct": false
     },
     {
      "text": "Пол красить",
      "correct": false
     }
    ],
    "num": 166
   },
   {
    "question": "Степень огнестойкости здания с деревянными конструкциями с оштукатуренной поверхностью",
    "options": [
     {
      "text": "I-III",
      "correct": false
     },
     {
      "text": "V",
      "correct": false
     },
     {
      "text": "П",
      "correct": false
     },
     {
      "text": "VII",
      "correct": false
     },
     {
      "text": "IV",
      "correct": true
     }
    ],
    "num": 167
   },
   {
    "question": "Классы зданий",
    "options": [
     {
      "text": "IV класса",
      "correct": true
     },
     {
      "text": "III класса",
      "correct": false
     },
     {
      "text": "V классов",
      "correct": false
     },
     {
      "text": "Х классов",
      "correct": false
     },
     {
      "text": "П класса",
      "correct": false
     }
    ],
    "num": 168
   },
   {
    "question": "Основные виды зданий:",
    "options": [
     {
      "text": "Гражданские, промышленные, сельскохозяйственные",
      "correct": true
     },
     {
      "text": "Жилые, общественные, промышленные",
      "correct": false
     },
     {
      "text": "Общественные, промышленные, жилые",
      "correct": false
     },
     {
      "text": "Общественные, промышленные",
      "correct": false
     },
     {
      "text": "Гражданские, промышленные",
      "correct": false
     }
    ],
    "num": 169
   },
   {
    "question": "Требования, которые отражают целесообразное размещение помещений в соответствии с назначением здания",
    "options": [
     {
      "text": "функциональные требования",
      "correct": true
     },
     {
      "text": "глобальные требования",
      "correct": false
     },
     {
      "text": "индустриальные требования",
      "correct": false
     },
     {
      "text": "вентиляционные требования",
      "correct": false
     },
     {
      "text": "погодные требования",
      "correct": false
     }
    ],
    "num": 170
   },
   {
    "question": "Расположение конструктивного элемента относительно координационных осей называют",
    "options": [
     {
      "text": "привязка",
      "correct": true
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "обвязка",
      "correct": false
     },
     {
      "text": "проживание",
      "correct": false
     }
    ],
    "num": 171
   },
   {
    "question": "Условные линии, представляющий собой размер, задает положение",
    "options": [
     {
      "text": "Оси в здании",
      "correct": true
     },
     {
      "text": "Ключевые элементы",
      "correct": false
     },
     {
      "text": "Пространственные ячейки",
      "correct": false
     },
     {
      "text": "Ключевые системы плана",
      "correct": false
     },
     {
      "text": "Перекрытия",
      "correct": false
     }
    ],
    "num": 172
   },
   {
    "question": "Система размещения помещений в здании",
    "options": [
     {
      "text": "Объемно-планировочное решение",
      "correct": true
     },
     {
      "text": "Система вертикальных элементов здания",
      "correct": false
     },
     {
      "text": "Ключевые элементы",
      "correct": false
     },
     {
      "text": "Ключевые системы плана",
      "correct": false
     },
     {
      "text": "Система перекрытия",
      "correct": false
     }
    ],
    "num": 173
   },
   {
    "question": "Элемент, находящиеся между перекрытиями.:",
    "options": [
     {
      "text": "Этажи",
      "correct": true
     },
     {
      "text": "Секции",
      "correct": false
     },
     {
      "text": "Комнаты",
      "correct": false
     },
     {
      "text": "Блоки",
      "correct": false
     },
     {
      "text": "Коридоры",
      "correct": false
     }
    ],
    "num": 174
   },
   {
    "question": "Что является основным элементом каркасной конструкции промышленного здания?",
    "options": [
     {
      "text": "Стены",
      "correct": false
     },
     {
      "text": "Стеновые колонны",
      "correct": false
     },
     {
      "text": "Поперечные рамы",
      "correct": true
     },
     {
      "text": "Зенитные фонари",
      "correct": false
     },
     {
      "text": "Защитные балки",
      "correct": false
     }
    ],
    "num": 175
   },
   {
    "question": "Какие элементы связаны с поперечными рамами в каркасной системе?",
    "options": [
     {
      "text": "Строительные конструкции",
      "correct": false
     },
     {
      "text": "Стропильные конструкции",
      "correct": false
     },
     {
      "text": "Продольные элементы",
      "correct": true
     },
     {
      "text": "Фундаментные балки",
      "correct": false
     },
     {
      "text": "Фундаментные колонны",
      "correct": false
     }
    ],
    "num": 176
   },
   {
    "question": "Что такое зенитные фонари?",
    "options": [
     {
      "text": "Часть элемента, служащие для подвешивания кранов",
      "correct": false
     },
     {
      "text": "Часть ограждающих конструкций",
      "correct": false
     },
     {
      "text": "Источник искусственного освещения",
      "correct": false
     },
     {
      "text": "Элементы для верхнего естественного освещения",
      "correct": true
     },
     {
      "text": "Имеет архитектуру здания",
      "correct": false
     }
    ],
    "num": 177
   },
   {
    "question": "Какое назначение имеет покрытие промышленного здания?",
    "options": [
     {
      "text": "Служит опорой для стропильных конструкций",
      "correct": false
     },
     {
      "text": "Защищает от атмосферных осадков",
      "correct": true
     },
     {
      "text": "Отдает нагрузку от колонн на фундамент",
      "correct": false
     },
     {
      "text": "Обеспечивает верхнее естественное освещение",
      "correct": false
     },
     {
      "text": "Служит для улучшения декоративного вида здания",
      "correct": false
     }
    ],
    "num": 178
   },
   {
    "question": "Какая функция стропильных конструкций?",
    "options": [
     {
      "text": "Устанавливаются на колонны и служат опорой для покрытия",
      "correct": true
     },
     {
      "text": "Служат опорой для рельсов кранов",
      "correct": false
     },
     {
      "text": "Поддерживает верхнее освещение",
      "correct": false
     },
     {
      "text": "Передают нагрузку от покрытия на фундамент",
      "correct": false
     },
     {
      "text": "Служат основой для ограждающих конструкций",
      "correct": false
     }
    ],
    "num": 179
   },
   {
    "question": "Что представляют собой подстропильные конструкции?",
    "options": [
     {
      "text": "Устанавливаются на колоннах и служат опорой для покрытия",
      "correct": false
     },
     {
      "text": "Применяются, если шаг колонн крайнего и среднего ряда не совпадает",
      "correct": true
     },
     {
      "text": "Передают нагрузку от стропильных конструкций на фундамент",
      "correct": false
     },
     {
      "text": "Используются для поддержки подкрановых балок",
      "correct": false
     },
     {
      "text": "Связывают поперечные и продольные элементы",
      "correct": false
     }
    ],
    "num": 180
   },
   {
    "question": "Какая функция подкрановых балок?",
    "options": [
     {
      "text": "Установка колонн",
      "correct": false
     },
     {
      "text": "Поддержка рельсов для кранов",
      "correct": true
     },
     {
      "text": "Обеспечивают верхнее освещение",
      "correct": false
     },
     {
      "text": "Опираются на фундаментные балки",
      "correct": false
     },
     {
      "text": "Указывает поперечные рамы",
      "correct": false
     }
    ],
    "num": 181
   },
   {
    "question": "Что являются основные колонны в каркасной системе?",
    "options": [
     {
      "text": "Обеспечивают верхнее освещение",
      "correct": false
     },
     {
      "text": "Для передачи нагрузки от покрытия на фундамент",
      "correct": true
     },
     {
      "text": "Служат опорой для рельсов кранов",
      "correct": false
     },
     {
      "text": "Связывают поперечные и продольные элементы",
      "correct": false
     },
     {
      "text": "Опора для нестандартного расположения колонн",
      "correct": false
     }
    ],
    "num": 182
   },
   {
    "question": "Где устанавливаются фахверковые колонны?",
    "options": [
     {
      "text": "В торцах здания для крепления стенового ограждения",
      "correct": true
     },
     {
      "text": "Нагрузки внутри здания для передачи",
      "correct": false
     },
     {
      "text": "На крышах для поддержки покрытия",
      "correct": false
     },
     {
      "text": "Фундаментные нагрузки для распределения",
      "correct": false
     },
     {
      "text": "Фонари в местах установки зенитных",
      "correct": false
     }
    ],
    "num": 183
   },
   {
    "question": "Какую роль играют фундаментные балки?",
    "options": [
     {
      "text": "Опора для колонн",
      "correct": false
     },
     {
      "text": "Устанавливают рельсы для кранов, для поддержки покрытия",
      "correct": false
     },
     {
      "text": "Передают нагрузку от стеновых панелей на фундамент",
      "correct": true
     },
     {
      "text": "Обеспечивают освещение",
      "correct": false
     },
     {
      "text": "Устанавливаются на крышах для покрытия",
      "correct": false
     }
    ],
    "num": 184
   },
   {
    "question": "Какая из конструкций служит для поддержания рельсов для кранов?",
    "options": [
     {
      "text": "Строительные конструкции",
      "correct": false
     },
     {
      "text": "Фундаментные колонны",
      "correct": false
     },
     {
      "text": "Подкрановые балки",
      "correct": true
     },
     {
      "text": "Стропильные конструкции",
      "correct": false
     },
     {
      "text": "Фундаментные балки",
      "correct": false
     }
    ],
    "num": 185
   },
   {
    "question": "Какие элементы крепятся к основным колоннам в каркасной конструкции?",
    "options": [
     {
      "text": "Зенитные фонари, элементы железобетона",
      "correct": false
     },
     {
      "text": "Стропильные конструкции, подкрановые балки",
      "correct": false
     },
     {
      "text": "Подкрановые балки, зентиные фонари",
      "correct": false
     },
     {
      "text": "Стены и ограждающие конструкции",
      "correct": true
     },
     {
      "text": "Фахверковые колонны, стены",
      "correct": false
     }
    ],
    "num": 186
   },
   {
    "question": "Что необходимо для обеспечения прочности и несущей способности здания?",
    "options": [
     {
      "text": "Лёгкое покрытие, легкое перекрытие",
      "correct": false
     },
     {
      "text": "Фахверковые колонны, каркасные стены",
      "correct": false
     },
     {
      "text": "Каждый элемент каркасной системы",
      "correct": true
     },
     {
      "text": "Подкрановые балки, фундаменты",
      "correct": false
     },
     {
      "text": "Зенитные фонари, элементы каркаса",
      "correct": false
     }
    ],
    "num": 187
   },
   {
    "question": "Какая из конструкций служит опорой для покрытия в бескаркасных схемах?",
    "options": [
     {
      "text": "Стропильные конструкции",
      "correct": true
     },
     {
      "text": "Подстропильные конструкции",
      "correct": false
     },
     {
      "text": "Поперечные рамы",
      "correct": false
     },
     {
      "text": "Подкрановые балки",
      "correct": false
     },
     {
      "text": "Полуфахверковые колонны",
      "correct": false
     }
    ],
    "num": 188
   },
   {
    "question": "Что защищает здание от атмосферных осадков в каркасной системе?",
    "options": [
     {
      "text": "Покрытие",
      "correct": true
     },
     {
      "text": "Стены",
      "correct": false
     },
     {
      "text": "Подкрановые балки",
      "correct": false
     },
     {
      "text": "Зенитные фонари",
      "correct": false
     },
     {
      "text": "Фахверковые колонны",
      "correct": false
     }
    ],
    "num": 189
   },
   {
    "question": "Что представляют собой сельскохозяйственные здания?",
    "options": [
     {
      "text": "Здания для хранения продуктов питания, служат опорой для рельсов кранов",
      "correct": false
     },
     {
      "text": "Сооружения, предназначенные для различных отраслей сельскохозяйственного производства",
      "correct": true
     },
     {
      "text": "Здания для выращивания растений, деревьев и цветов",
      "correct": false
     },
     {
      "text": "Строения для организации торговли",
      "correct": false
     },
     {
      "text": "Промышленные здания для переработки продуктов",
      "correct": false
     }
    ],
    "num": 190
   },
   {
    "question": "Какие виды зданий относятся к животноводческим?",
    "options": [
     {
      "text": "Овощехранилища",
      "correct": false
     },
     {
      "text": "Инкубатории",
      "correct": false
     },
     {
      "text": "Коровники, свинарники, конюшни",
      "correct": true
     },
     {
      "text": "Теплицы и парники",
      "correct": false
     },
     {
      "text": "Складские сооружения",
      "correct": false
     }
    ],
    "num": 191
   },
   {
    "question": "Какое сооружение относится к птицеводческим?",
    "options": [
     {
      "text": "Телятники для содержания взрослых телят",
      "correct": false
     },
     {
      "text": "Птичники для содержания взрослой птицы",
      "correct": true
     },
     {
      "text": "Складские помещения для зерна",
      "correct": false
     },
     {
      "text": "Ветеринарные амбулатории",
      "correct": false
     },
     {
      "text": "Кукурузохранилища",
      "correct": false
     }
    ],
    "num": 192
   },
   {
    "question": "Что из следующего относится к ветеринарным сооружениям?",
    "options": [
     {
      "text": "Парники для происпарения",
      "correct": false
     },
     {
      "text": "Ветеринарные амбулатории",
      "correct": true
     },
     {
      "text": "Телятники",
      "correct": false
     },
     {
      "text": "Теплицы",
      "correct": false
     },
     {
      "text": "Овощехранилища",
      "correct": false
     }
    ],
    "num": 193
   },
   {
    "question": "Что из следующего относится к складским зданиям?",
    "options": [
     {
      "text": "Зернохранилища и элеваторы",
      "correct": true
     },
     {
      "text": "Инкубатории,коровники",
      "correct": false
     },
     {
      "text": "Коровники, теплицы",
      "correct": false
     },
     {
      "text": "Теплицы, конюшни",
      "correct": false
     },
     {
      "text": "Конюшни,инкубатории",
      "correct": false
     }
    ],
    "num": 194
   },
   {
    "question": "Какое здание используется для выращивания овощей и цветов?",
    "options": [
     {
      "text": "Амбулатория",
      "correct": false
     },
     {
      "text": "Птичник",
      "correct": false
     },
     {
      "text": "Теплица",
      "correct": true
     },
     {
      "text": "Свинарник",
      "correct": false
     },
     {
      "text": "Кукурузохранилище",
      "correct": false
     }
    ],
    "num": 195
   },
   {
    "question": "Что поддерживает колонны или опоры в сельскохозяйственном здании?",
    "options": [
     {
      "text": "Освещение,вентиляцию",
      "correct": false
     },
     {
      "text": "Перекрытия и крышу",
      "correct": true
     },
     {
      "text": "Окна, двери",
      "correct": false
     },
     {
      "text": "Ворота, перегородки",
      "correct": false
     },
     {
      "text": "Мебель, оборудование",
      "correct": false
     }
    ],
    "num": 196
   },
   {
    "question": "Для чего нужны ворота в сельскохозяйственном здании?",
    "options": [
     {
      "text": "Для подъема животных на крышу",
      "correct": false
     },
     {
      "text": "Для ввоза крупного оборудования и транспортных средств",
      "correct": true
     },
     {
      "text": "Для разделения помещений по этажам",
      "correct": false
     },
     {
      "text": "Для обеспечения естественного освещения",
      "correct": false
     },
     {
      "text": "Для установки окон и дверей",
      "correct": false
     }
    ],
    "num": 197
   },
   {
    "question": "Как маркируется площадь",
    "options": [
     {
      "text": "S",
      "correct": true
     },
     {
      "text": "U",
      "correct": false
     },
     {
      "text": "T",
      "correct": false
     },
     {
      "text": "R",
      "correct": false
     },
     {
      "text": "E",
      "correct": false
     }
    ],
    "num": 198
   },
   {
    "question": "Как маркируется объем",
    "options": [
     {
      "text": "V",
      "correct": true
     },
     {
      "text": "Q",
      "correct": false
     },
     {
      "text": "M",
      "correct": false
     },
     {
      "text": "A",
      "correct": false
     },
     {
      "text": "B",
      "correct": false
     }
    ],
    "num": 199
   },
   {
    "question": "Как маркируется длина",
    "options": [
     {
      "text": "L",
      "correct": true
     },
     {
      "text": "D",
      "correct": false
     },
     {
      "text": "F",
      "correct": false
     },
     {
      "text": "G",
      "correct": false
     },
     {
      "text": "T",
      "correct": false
     }
    ],
    "num": 200
   }
  ]
 },
 {
  "id": "test3",
  "title": "ПМ2 — Организация строительных работ",
  "source": "пм2-141-2",
  "questions": [
   {
    "question": "Что такое звено в контексте рабочей организации?",
    "options": [
     {
      "text": "Подразделение, состоящее из одного рабочего",
      "correct": false
     },
     {
      "text": "Группа из нескольких рабочих разной квалификации",
      "correct": true
     },
     {
      "text": "Запас материалов на складе бригад и рабочих",
      "correct": false
     },
     {
      "text": "Железнодорожный транспорт",
      "correct": false
     },
     {
      "text": "Отдельный проект или задача",
      "correct": false
     }
    ],
    "num": 1
   },
   {
    "question": "Максимальный состав звена по количеству рабочих",
    "options": [
     {
      "text": "11-2 рабочих",
      "correct": false
     },
     {
      "text": "13-14 рабочих",
      "correct": false
     },
     {
      "text": "2-5 рабочих",
      "correct": true
     },
     {
      "text": "6-10 рабочих",
      "correct": false
     },
     {
      "text": "10-15 рабочих",
      "correct": false
     }
    ],
    "num": 2
   },
   {
    "question": "Что такое специализированные бригады?",
    "options": [
     {
      "text": "Транспорт для перемещения грузов по территории разных профессий",
      "correct": false
     },
     {
      "text": "Кладка под лопатку, выполняющие разные типы работ",
      "correct": false
     },
     {
      "text": "Сочетание звеньев одной профессии, организованные для однородных процессов",
      "correct": true
     },
     {
      "text": "Бригады, работающие на малом объеме работ",
      "correct": false
     },
     {
      "text": "Группы, которые не имеют определенной квалификации",
      "correct": false
     }
    ],
    "num": 3
   },
   {
    "question": "Сколько человек обычно включает комплексная бригада?",
    "options": [
     {
      "text": "11-22 человек",
      "correct": false
     },
     {
      "text": "25-33 человек",
      "correct": false
     },
     {
      "text": "37-47 человек",
      "correct": false
     },
     {
      "text": "50-60 человек",
      "correct": true
     },
     {
      "text": "74-85 человек",
      "correct": false
     }
    ],
    "num": 4
   },
   {
    "question": "Какие документы используют для определения норм времени на строительные работы?",
    "options": [
     {
      "text": "Сметная документация",
      "correct": false
     },
     {
      "text": "Проектно-сметная документация",
      "correct": false
     },
     {
      "text": "Таблицы Единые нормы и расценки",
      "correct": true
     },
     {
      "text": "План строительства",
      "correct": false
     },
     {
      "text": "Технический паспорт здания",
      "correct": false
     }
    ],
    "num": 5
   },
   {
    "question": "Кто назначается бригадиром комплексной бригады?",
    "options": [
     {
      "text": "Любой рабочий",
      "correct": false
     },
     {
      "text": "Рабочий с высшим образованием",
      "correct": false
     },
     {
      "text": "Наиболее квалифицированный рабочий ведущей специальности",
      "correct": true
     },
     {
      "text": "Рабочий, имеющий опыт менее 5 лет",
      "correct": false
     },
     {
      "text": "Рабочий, выбранный путем голосования",
      "correct": false
     }
    ],
    "num": 6
   },
   {
    "question": "Какой вид транспорта перемещает грузы от места получения до объектов строительства?",
    "options": [
     {
      "text": "Демонтаж старых построек",
      "correct": false
     },
     {
      "text": "Горизонтальный транспорт",
      "correct": true
     },
     {
      "text": "Пешеходный транспорт",
      "correct": false
     },
     {
      "text": "Воздушный транспорт",
      "correct": false
     },
     {
      "text": "Погрузка и разгрузка на объектах",
      "correct": false
     }
    ],
    "num": 7
   },
   {
    "question": "Как измеряется норма времени в Единые нормы и расценки?",
    "options": [
     {
      "text": "В рублях за час",
      "correct": false
     },
     {
      "text": "В часах или минутах на единицу работы",
      "correct": true
     },
     {
      "text": "В количестве материалов на квадратный метр",
      "correct": false
     },
     {
      "text": "В объёме выполненных работ за день",
      "correct": false
     },
     {
      "text": "В численности рабочих на объекте",
      "correct": false
     }
    ],
    "num": 8
   },
   {
    "question": "Что обозначает термин \"внутрипостроечный транспорт\"?",
    "options": [
     {
      "text": "Перевозка грузов на строительную площадку",
      "correct": false
     },
     {
      "text": "Перемещение грузов по территории строительства",
      "correct": true
     },
     {
      "text": "Доставка материалов от поставщиков",
      "correct": false
     },
     {
      "text": "Планировка и выемка грунта",
      "correct": false
     },
     {
      "text": "Перевозка на общественных дорогах",
      "correct": false
     }
    ],
    "num": 9
   },
   {
    "question": "Какова основная цель использования ЕНиР в строительстве?",
    "options": [
     {
      "text": "Определение стоимости проектирования",
      "correct": false
     },
     {
      "text": "Установление сроков поставки материалов",
      "correct": false
     },
     {
      "text": "Нормирование труда и расчёт затрат",
      "correct": true
     },
     {
      "text": "Управление техническим складом",
      "correct": false
     },
     {
      "text": "Контроль качества строительных материалов",
      "correct": false
     }
    ],
    "num": 10
   },
   {
    "question": "Как называется основное руководство по строительным нормам и правилам, которым должны следовать все строительные компании?",
    "options": [
     {
      "text": "Строительный паспорт",
      "correct": false
     },
     {
      "text": "Строительный план",
      "correct": false
     },
     {
      "text": "Строительные нормы и правила",
      "correct": true
     },
     {
      "text": "Техническое задание",
      "correct": false
     },
     {
      "text": "Пожарный регламент",
      "correct": false
     }
    ],
    "num": 11
   },
   {
    "question": "Какой процент всех перевозок строительных грузов осуществляется автомобильным транспортом?",
    "options": [
     {
      "text": "50%",
      "correct": false
     },
     {
      "text": "70%",
      "correct": false
     },
     {
      "text": "30%",
      "correct": false
     },
     {
      "text": "80%",
      "correct": true
     },
     {
      "text": "90%",
      "correct": false
     }
    ],
    "num": 12
   },
   {
    "question": "Какова минимальная ширина проезжей части при двухполосном движении с уширением для стоянки?",
    "options": [
     {
      "text": "3,0 м",
      "correct": false
     },
     {
      "text": "3,5 м",
      "correct": false
     },
     {
      "text": "5,0 м",
      "correct": false
     },
     {
      "text": "6,0 м",
      "correct": true
     },
     {
      "text": "7,0 м",
      "correct": false
     }
    ],
    "num": 13
   },
   {
    "question": "К какому типу транспорта относятся бортовые автомашины?",
    "options": [
     {
      "text": "Строительный паспорт",
      "correct": false
     },
     {
      "text": "Универсальный транспорт",
      "correct": true
     },
     {
      "text": "Запас материалов на складе",
      "correct": false
     },
     {
      "text": "Стальные конструкции",
      "correct": false
     },
     {
      "text": "Экспедиторский транспорт",
      "correct": false
     }
    ],
    "num": 14
   },
   {
    "question": "Что такое ЕНиР?",
    "options": [
     {
      "text": "это единые нормы и расценки на различные виды строительных и монтажных работ",
      "correct": true
     },
     {
      "text": "это единые нормы и расценки",
      "correct": true
     },
     {
      "text": "это единые нормы и правила",
      "correct": false
     },
     {
      "text": "это единые правила",
      "correct": false
     },
     {
      "text": "это нормативные документы",
      "correct": false
     },
     {
      "text": "это нормативность единых документов",
      "correct": false
     }
    ],
    "num": 15
   },
   {
    "question": "Что входит в первую группу машин и механизмов для погрузочно-разгрузочных работ?",
    "options": [
     {
      "text": "Запасы",
      "correct": false
     },
     {
      "text": "Краны",
      "correct": true
     },
     {
      "text": "Автомобили",
      "correct": false
     },
     {
      "text": "Упаковочные машины",
      "correct": false
     },
     {
      "text": "Подъемники",
      "correct": false
     }
    ],
    "num": 16
   },
   {
    "question": "Какова грузоподъемность одноковшовых погрузчиков?",
    "options": [
     {
      "text": "1-3 т",
      "correct": false
     },
     {
      "text": "2-10 т",
      "correct": true
     },
     {
      "text": "7-9 т",
      "correct": false
     },
     {
      "text": "13-15 т",
      "correct": false
     },
     {
      "text": "15-25 т",
      "correct": false
     }
    ],
    "num": 17
   },
   {
    "question": "Что такое страховой запас?",
    "options": [
     {
      "text": "Одноковшовый погрузчик",
      "correct": false
     },
     {
      "text": "Запас для покрытия срывов в поставках",
      "correct": true
     },
     {
      "text": "Работы, выполняющий рабочий с высшим образованием",
      "correct": false
     },
     {
      "text": "Резервирование на стройке",
      "correct": false
     },
     {
      "text": "Запас, используемый для тестирования",
      "correct": false
     }
    ],
    "num": 18
   },
   {
    "question": "Какой тип склада предназначен для хранения дорогостоящих материалов?",
    "options": [
     {
      "text": "Открытый склад",
      "correct": false
     },
     {
      "text": "Демонтаж работы",
      "correct": false
     },
     {
      "text": "Закрытый склад",
      "correct": true
     },
     {
      "text": "Укладка плитки на фасаде",
      "correct": false
     },
     {
      "text": "Приобъектный склад",
      "correct": false
     }
    ],
    "num": 19
   },
   {
    "question": "Какой тип погрузки используется для перемещения сыпучих материалов?",
    "options": [
     {
      "text": "Строительный паспорт",
      "correct": false
     },
     {
      "text": "Многоковшовый погрузчик",
      "correct": true
     },
     {
      "text": "Технологическая карта",
      "correct": false
     },
     {
      "text": "Лоток",
      "correct": false
     },
     {
      "text": "Проект производства работ",
      "correct": false
     }
    ],
    "num": 20
   },
   {
    "question": "Что такое траншея?",
    "options": [
     {
      "text": "Внешний вид фасада",
      "correct": false
     },
     {
      "text": "Временная выемка шириной до 3 м",
      "correct": true
     },
     {
      "text": "Деревянные изделия с архитектурой",
      "correct": false
     },
     {
      "text": "Обратная засыпка",
      "correct": false
     },
     {
      "text": "Наклонная поверхность",
      "correct": false
     }
    ],
    "num": 21
   },
   {
    "question": "Какой вид строительных грузов не требует защиты от атмосферных воздействий?",
    "options": [
     {
      "text": "Деревянные изделия",
      "correct": false
     },
     {
      "text": "Цемент",
      "correct": false
     },
     {
      "text": "Кирпич",
      "correct": true
     },
     {
      "text": "Песок",
      "correct": false
     },
     {
      "text": "Гипс",
      "correct": false
     }
    ],
    "num": 22
   },
   {
    "question": "Для чего предназначены подкладки и прокладки при укладке сборных изделий?",
    "options": [
     {
      "text": "Для улучшения внешнего вида",
      "correct": false
     },
     {
      "text": "Для обеспечения устойчивости",
      "correct": true
     },
     {
      "text": "Для увеличения веса",
      "correct": false
     },
     {
      "text": "Для защиты от влаги",
      "correct": false
     },
     {
      "text": "Для уменьшения стоимости",
      "correct": false
     }
    ],
    "num": 23
   },
   {
    "question": "Какой вид материалов чаще всего используется для временных складов?",
    "options": [
     {
      "text": "Деревянные изделия",
      "correct": true
     },
     {
      "text": "Стальные конструкции",
      "correct": false
     },
     {
      "text": "Дорогие электроника",
      "correct": false
     },
     {
      "text": "Стеклянные элементы",
      "correct": false
     },
     {
      "text": "Металлические трубы",
      "correct": false
     }
    ],
    "num": 24
   },
   {
    "question": "Что такое многоковшовый погрузчик?",
    "options": [
     {
      "text": "Погрузчик с одним ковшом",
      "correct": false
     },
     {
      "text": "Погрузчик с несколькими ковшами",
      "correct": true
     },
     {
      "text": "Погрузчик с механизмом для поднятия",
      "correct": false
     },
     {
      "text": "Предназначенный только для твердых материалов",
      "correct": false
     },
     {
      "text": "Погрузчик, который не может перемещаться",
      "correct": false
     }
    ],
    "num": 25
   },
   {
    "question": "Запас для покрытия срывов в поставках",
    "options": [
     {
      "text": "страховой запас",
      "correct": true
     },
     {
      "text": "фундаментный запас",
      "correct": false
     },
     {
      "text": "оконный запас",
      "correct": false
     },
     {
      "text": "дверной запас",
      "correct": false
     },
     {
      "text": "стеновой запас",
      "correct": false
     }
    ],
    "num": 26
   },
   {
    "question": "Какое определение имеет понятие \"обратная засыпка\"?",
    "options": [
     {
      "text": "Перемещение грунта в другие места",
      "correct": false
     },
     {
      "text": "Укладка грунта в пазухи между сооружением и откосом",
      "correct": true
     },
     {
      "text": "Загрузка кирпича в контейнеры",
      "correct": false
     },
     {
      "text": "Снятие верхнего слоя кровли с защиты теплоизоляции",
      "correct": false
     },
     {
      "text": "Упаковка сыпучих материалов",
      "correct": false
     }
    ],
    "num": 27
   },
   {
    "question": "Временная выемка шириной до 3 м",
    "options": [
     {
      "text": "траншея",
      "correct": true
     },
     {
      "text": "фундамент",
      "correct": false
     },
     {
      "text": "кирпичи",
      "correct": false
     },
     {
      "text": "кладка",
      "correct": false
     },
     {
      "text": "двери",
      "correct": false
     }
    ],
    "num": 28
   },
   {
    "question": "Какова цель создания производственного запаса?",
    "options": [
     {
      "text": "Для фасада и фундамента",
      "correct": false
     },
     {
      "text": "Для стен и монтажа плит перекрытий",
      "correct": false
     },
     {
      "text": "Для обеспечения непрерывности процесса",
      "correct": true
     },
     {
      "text": "Для снижения уровня шума",
      "correct": false
     },
     {
      "text": "Для улучшения качества материалов",
      "correct": false
     }
    ],
    "num": 29
   },
   {
    "question": "Какой материал относится к тяжелым грузам в строительстве?",
    "options": [
     {
      "text": "Песок",
      "correct": false
     },
     {
      "text": "Щебень",
      "correct": false
     },
     {
      "text": "Бетонные плиты",
      "correct": true
     },
     {
      "text": "Кирпич",
      "correct": false
     },
     {
      "text": "Краска",
      "correct": false
     }
    ],
    "num": 30
   },
   {
    "question": "Какой элемент транспортировки составляет около 25% стоимости строительства?",
    "options": [
     {
      "text": "Бетонирование",
      "correct": false
     },
     {
      "text": "Плиты перекрытия",
      "correct": false
     },
     {
      "text": "Кровля",
      "correct": false
     },
     {
      "text": "Фундаментация",
      "correct": false
     },
     {
      "text": "Доставка",
      "correct": true
     }
    ],
    "num": 31
   },
   {
    "question": "Какова ширина дороги для тяжелых машин грузоподъемностью 25-30 т?",
    "options": [
     {
      "text": "3,5 м",
      "correct": false
     },
     {
      "text": "5,0 м",
      "correct": false
     },
     {
      "text": "7,0 м",
      "correct": false
     },
     {
      "text": "8,0 м",
      "correct": true
     },
     {
      "text": "9,0 м",
      "correct": false
     }
    ],
    "num": 32
   },
   {
    "question": "Укладка грунта в пазухи между сооружением и откосом",
    "options": [
     {
      "text": "обратная засыпка",
      "correct": true
     },
     {
      "text": "страховой запас",
      "correct": false
     },
     {
      "text": "доставка материала",
      "correct": false
     },
     {
      "text": "гидроизоляция",
      "correct": false
     },
     {
      "text": "теплоизоляция",
      "correct": false
     }
    ],
    "num": 33
   },
   {
    "question": "К какому типу относятся мостовые краны?",
    "options": [
     {
      "text": "Обычные краны",
      "correct": false
     },
     {
      "text": "Специальные краны",
      "correct": true
     },
     {
      "text": "Легкие краны",
      "correct": false
     },
     {
      "text": "Передвижные краны",
      "correct": false
     },
     {
      "text": "Автокраны",
      "correct": false
     }
    ],
    "num": 34
   },
   {
    "question": "Какова максимальная высота штабеля для прямоугольных ригелей?",
    "options": [
     {
      "text": "2,0 м",
      "correct": false
     },
     {
      "text": "2,3 м",
      "correct": true
     },
     {
      "text": "2,4 м",
      "correct": false
     },
     {
      "text": "2,2 м",
      "correct": false
     },
     {
      "text": "2,8 м",
      "correct": false
     }
    ],
    "num": 35
   },
   {
    "question": "Какое определение имеет \"объектный транспорт\"?",
    "options": [
     {
      "text": "Транспорт для перемещения грузов по территории",
      "correct": true
     },
     {
      "text": "Транспорт, для фасада и фундамента",
      "correct": false
     },
     {
      "text": "Транспорт, для стен и монтажа плит перекрытий",
      "correct": false
     },
     {
      "text": "Транспорт, для обеспечения прерывности процесса",
      "correct": false
     },
     {
      "text": "Транспорт, для снижения уровня шума",
      "correct": false
     }
    ],
    "num": 36
   },
   {
    "question": "Какой вид грузов представляет собой мелкоштучные материалы?",
    "options": [
     {
      "text": "Бетон",
      "correct": false
     },
     {
      "text": "Щебень",
      "correct": false
     },
     {
      "text": "Кирпич",
      "correct": true
     },
     {
      "text": "Керамзит",
      "correct": false
     },
     {
      "text": "Гравий",
      "correct": false
     }
    ],
    "num": 37
   },
   {
    "question": "Какой вид грузов не является сыпучим?",
    "options": [
     {
      "text": "Гравий",
      "correct": false
     },
     {
      "text": "Песок",
      "correct": false
     },
     {
      "text": "Щебень",
      "correct": false
     },
     {
      "text": "Бетонная смесь",
      "correct": true
     },
     {
      "text": "Грунт",
      "correct": false
     }
    ],
    "num": 38
   },
   {
    "question": "Из каких камней выполняется бутовая кладка?",
    "options": [
     {
      "text": "Только из кирпичей",
      "correct": false
     },
     {
      "text": "Только из округлых камней, фундамента, сыпучисти",
      "correct": false
     },
     {
      "text": "Из камней неправильной формы, рваных и постелистых",
      "correct": true
     },
     {
      "text": "Из натурального камня и бетона, фасада, окна",
      "correct": false
     },
     {
      "text": "Из плитки",
      "correct": false
     }
    ],
    "num": 39
   },
   {
    "question": "Какие камни используются в бутовой кладке для фундаментов?",
    "options": [
     {
      "text": "Установка внешней кровли",
      "correct": false
     },
     {
      "text": "Только фундаменты",
      "correct": false
     },
     {
      "text": "Рваные камни",
      "correct": true
     },
     {
      "text": "Бетонная смесь",
      "correct": false
     },
     {
      "text": "Керамические плитки",
      "correct": false
     }
    ],
    "num": 40
   },
   {
    "question": "Транспорт для перемещения грузов по территории",
    "options": [
     {
      "text": "объектный транспорт",
      "correct": true
     },
     {
      "text": "водный транспорт",
      "correct": false
     },
     {
      "text": "проводный транспорт",
      "correct": false
     },
     {
      "text": "фундаментный транспорт",
      "correct": false
     },
     {
      "text": "велосипеды",
      "correct": false
     }
    ],
    "num": 41
   },
   {
    "question": "Как называется способ кладки, при котором используются горизонтальные ряды с перевязкой швов?",
    "options": [
     {
      "text": "Кладка для перегруза",
      "correct": false
     },
     {
      "text": "Кладка «под лопатку»",
      "correct": true
     },
     {
      "text": "Кладка для архитектуры",
      "correct": false
     },
     {
      "text": "Кладка для установки фундамента",
      "correct": false
     },
     {
      "text": "Кладка «без швов»",
      "correct": false
     }
    ],
    "num": 42
   },
   {
    "question": "Кладка «под лопатку»",
    "options": [
     {
      "text": "способ кладки, при котором используются горизонтальные ряды с перевязкой швов",
      "correct": true
     },
     {
      "text": "способ кладки, при котором используются фундаментные балки с перевязкой швов",
      "correct": false
     },
     {
      "text": "способ кладки, при котором используются дверные проемы с перевязкой швов",
      "correct": false
     },
     {
      "text": "способ кладки, при котором используются оконные проемы с перевязкой швов",
      "correct": false
     },
     {
      "text": "способ кладки, при котором используются простенок с перевязкой швов",
      "correct": false
     }
    ],
    "num": 43
   },
   {
    "question": "Какова толщина каждого ряда при кладке «под лопатку»?",
    "options": [
     {
      "text": "10 см",
      "correct": false
     },
     {
      "text": "12 см",
      "correct": false
     },
     {
      "text": "24 см",
      "correct": false
     },
     {
      "text": "25 см",
      "correct": true
     },
     {
      "text": "30 см",
      "correct": false
     }
    ],
    "num": 44
   },
   {
    "question": "Какую подвижность должен иметь раствор для кладки «под лопатку»?",
    "options": [
     {
      "text": "50-70 мм",
      "correct": false
     },
     {
      "text": "30-50 мм",
      "correct": false
     },
     {
      "text": "10-30 мм",
      "correct": false
     },
     {
      "text": "40-60 мм",
      "correct": true
     },
     {
      "text": "70-90 мм",
      "correct": false
     }
    ],
    "num": 45
   },
   {
    "question": "Какой способ кладки используется для малоэтажных зданий?",
    "options": [
     {
      "text": "Кладка для перегруза",
      "correct": false
     },
     {
      "text": "Кладка «под залив»",
      "correct": true
     },
     {
      "text": "Кладка для архитектуры",
      "correct": false
     },
     {
      "text": "Кладка для установки фундамента",
      "correct": false
     },
     {
      "text": "Кладка «без швов»",
      "correct": false
     }
    ],
    "num": 46
   },
   {
    "question": "Какова толщина каждого ряда при кладке «под залив»?",
    "options": [
     {
      "text": "5-10 см",
      "correct": false
     },
     {
      "text": "5-15 см",
      "correct": false
     },
     {
      "text": "15-20 см",
      "correct": true
     },
     {
      "text": "5-25 см",
      "correct": false
     },
     {
      "text": "5-30 см",
      "correct": false
     }
    ],
    "num": 47
   },
   {
    "question": "Какой тип раствора используется при кладке «под залив»?",
    "options": [
     {
      "text": "С высокой подвижностью",
      "correct": false
     },
     {
      "text": "С низкой подвижностью",
      "correct": false
     },
     {
      "text": "С подвижностью 40-60 мм",
      "correct": false
     },
     {
      "text": "С подвижностью 13-15 см",
      "correct": true
     },
     {
      "text": "Без раствора",
      "correct": false
     }
    ],
    "num": 48
   },
   {
    "question": "Что представляет собой бутобетонная кладка?",
    "options": [
     {
      "text": "Кладка из только рваных камней",
      "correct": false
     },
     {
      "text": "Кладка, выполненная из кирпичей",
      "correct": false
     },
     {
      "text": "Кладка с втапливанием бутового камня в бетонную смесь",
      "correct": true
     },
     {
      "text": "Кладка с использованием только округлых камней",
      "correct": false
     },
     {
      "text": "Кладка без использования бетона",
      "correct": false
     }
    ],
    "num": 49
   },
   {
    "question": "Как называется кладка с втапливанием бутового камня в бетонную смесь?",
    "options": [
     {
      "text": "Бутобетонная кладка",
      "correct": true
     },
     {
      "text": "Фундаментная кладка",
      "correct": false
     },
     {
      "text": "Стеновая кладка",
      "correct": false
     },
     {
      "text": "Кладка горизонтальности",
      "correct": false
     },
     {
      "text": "Кладка вертикальности",
      "correct": false
     }
    ],
    "num": 50
   },
   {
    "question": "Какова осадка конуса для малоподвижной бетонной смеси в бутобетонной кладке?",
    "options": [
     {
      "text": "6-8 см",
      "correct": false
     },
     {
      "text": "3-5 см",
      "correct": true
     },
     {
      "text": "6-8 см",
      "correct": false
     },
     {
      "text": "4-6 см",
      "correct": false
     },
     {
      "text": "2-4 см",
      "correct": false
     }
    ],
    "num": 51
   },
   {
    "question": "Какой максимальный размер камней используется в бутобетонной кладке?",
    "options": [
     {
      "text": "80 см",
      "correct": false
     },
     {
      "text": "20 см",
      "correct": false
     },
     {
      "text": "30 см",
      "correct": true
     },
     {
      "text": "40 см",
      "correct": false
     },
     {
      "text": "60 см",
      "correct": false
     }
    ],
    "num": 52
   },
   {
    "question": "Какую площадь имеет прямоугольный участок земли, если его длина составляет 20 м, а ширина — 15 м?",
    "options": [
     {
      "text": "200 м²",
      "correct": false
     },
     {
      "text": "600 м²",
      "correct": false
     },
     {
      "text": "300 м²",
      "correct": true
     },
     {
      "text": "800",
      "correct": false
     },
     {
      "text": "400 м²",
      "correct": false
     }
    ],
    "num": 53
   },
   {
    "question": "Каков объём прямоугольного бассейна, если его длина 10 м, ширина 5 м, а глубина 2 м?",
    "options": [
     {
      "text": "800 м³",
      "correct": false
     },
     {
      "text": "600 м³",
      "correct": false
     },
     {
      "text": "100 м³",
      "correct": true
     },
     {
      "text": "200 м³",
      "correct": false
     },
     {
      "text": "400 м³",
      "correct": false
     }
    ],
    "num": 54
   },
   {
    "question": "Какова площадь пола прямоугольной комнаты, если длина составляет 9 м, а ширина — 6 м?",
    "options": [
     {
      "text": "45 м²",
      "correct": false
     },
     {
      "text": "54 м²",
      "correct": true
     },
     {
      "text": "63 м²",
      "correct": false
     },
     {
      "text": "71 м²",
      "correct": false
     },
     {
      "text": "95 м²",
      "correct": false
     }
    ],
    "num": 55
   },
   {
    "question": "Какую площадь имеет квадратная комната, если длина её стороны равна 8 м?",
    "options": [
     {
      "text": "15 м²",
      "correct": false
     },
     {
      "text": "33 м²",
      "correct": false
     },
     {
      "text": "64 м²",
      "correct": false
     },
     {
      "text": "81 м²",
      "correct": false
     },
     {
      "text": "103 м²",
      "correct": false
     }
    ],
    "num": 56
   },
   {
    "question": "Какие группы работников необходимы для выполнения монтажных работ в строительстве?",
    "options": [
     {
      "text": "Электрики и сантехники,",
      "correct": false
     },
     {
      "text": "Строители, монтажники, сварщики",
      "correct": true
     },
     {
      "text": "Программисты и дизайнеры",
      "correct": false
     },
     {
      "text": "Менеджеры проектов и логисты",
      "correct": false
     },
     {
      "text": "Геодезисты и архитекторы",
      "correct": false
     }
    ],
    "num": 57
   },
   {
    "question": "Какое основное требование предъявляется к рабочей силе в строительстве?",
    "options": [
     {
      "text": "Способность работать только в дневное время",
      "correct": false
     },
     {
      "text": "Знание основ бухгалтерского учета",
      "correct": false
     },
     {
      "text": "Высокий уровень квалификации и физическая выносливость",
      "correct": true
     },
     {
      "text": "Понимание процессов проектирования",
      "correct": false
     },
     {
      "text": "Способность работать с высокой нагрузкой на компьютере",
      "correct": false
     }
    ],
    "num": 58
   },
   {
    "question": "Здание -это",
    "options": [
     {
      "text": "Наземные постройки с помещениями для отдыха, учебы, работы и т.д.",
      "correct": true
     },
     {
      "text": "Постройки необходимые для постоянного и временного проживания",
      "correct": false
     },
     {
      "text": "Постройки жилого назначения.",
      "correct": false
     },
     {
      "text": "Постройки технического назначения",
      "correct": false
     },
     {
      "text": "Постройки для удовлетворения материальных потребностей",
      "correct": false
     }
    ],
    "num": 59
   },
   {
    "question": "Какие трудовые ресурсы чаще всего привлекаются на этапе земляных работ в строительстве?",
    "options": [
     {
      "text": "Электрики",
      "correct": false
     },
     {
      "text": "Каменщики",
      "correct": false
     },
     {
      "text": "Землеройщики и экскаваторщики",
      "correct": true
     },
     {
      "text": "Строители-фундаментальщики",
      "correct": false
     },
     {
      "text": "Архитекторы и проектировщики",
      "correct": false
     }
    ],
    "num": 60
   },
   {
    "question": "Какую роль играют трудовые ресурсы в строительных процессах?",
    "options": [
     {
      "text": "Определение количества материалов для строительства",
      "correct": false
     },
     {
      "text": "Они помогают ускорить проектирование зданий",
      "correct": false
     },
     {
      "text": "Они обеспечивают выполнение строительных работ на всех этапах строительства",
      "correct": true
     },
     {
      "text": "Они занимаются только организацией транспортировки",
      "correct": false
     },
     {
      "text": "Они влияют только на качество строительных материалов",
      "correct": false
     }
    ],
    "num": 61
   },
   {
    "question": "Какова основная цель разработки проекта организации строительства (ПОС)?",
    "options": [
     {
      "text": "Они обеспечивают необходимое количество строительных материалов",
      "correct": false
     },
     {
      "text": "Обоснование сметной стоимости строительства",
      "correct": false
     },
     {
      "text": "Повышение эффективности использования строительных машин",
      "correct": false
     },
     {
      "text": "Обеспечение своевременного ввода объектов в эксплуатацию с минимальными затратами и высоким качеством",
      "correct": true
     },
     {
      "text": "Подготовка рабочей силы для строительных работ",
      "correct": false
     }
    ],
    "num": 62
   },
   {
    "question": "Кто разрабатывает проект организации строительства (ПОС)?",
    "options": [
     {
      "text": "Монтажник",
      "correct": false
     },
     {
      "text": "Финансовая организация",
      "correct": false
     },
     {
      "text": "Генеральная проектная организация",
      "correct": true
     },
     {
      "text": "Бухгалтерская организация",
      "correct": false
     },
     {
      "text": "Архитектурное бюро",
      "correct": false
     }
    ],
    "num": 63
   },
   {
    "question": "Кто разрабатывает проект производства работ (ППР)?",
    "options": [
     {
      "text": "Электрик, плотник, сантехник, каменщик, механик",
      "correct": false
     },
     {
      "text": "Подрядная организация или специализированная организация",
      "correct": true
     },
     {
      "text": "Архитектурная проектная группа",
      "correct": false
     },
     {
      "text": "Строительный входной контроль",
      "correct": false
     },
     {
      "text": "Государственные документы",
      "correct": false
     }
    ],
    "num": 64
   },
   {
    "question": "Сохранение заданного температурно-влажного режима в помещениях отвечает требованиям",
    "options": [
     {
      "text": "теплоизоляции",
      "correct": true
     },
     {
      "text": "прочности",
      "correct": false
     },
     {
      "text": "постройки",
      "correct": false
     },
     {
      "text": "назначение",
      "correct": false
     },
     {
      "text": "долговечности",
      "correct": false
     }
    ],
    "num": 65
   },
   {
    "question": "К первой степени долговечности относят здания, срок службы которых составляет не менее.,.",
    "options": [
     {
      "text": "100 лет",
      "correct": true
     },
     {
      "text": "5 лет",
      "correct": false
     },
     {
      "text": "50 лет",
      "correct": false
     },
     {
      "text": "20 лет",
      "correct": false
     },
     {
      "text": "75лет",
      "correct": false
     }
    ],
    "num": 66
   },
   {
    "question": "Какую информацию в первую очередь содержит ведомость объёмов работ в календарном плане строительства?",
    "options": [
     {
      "text": "Изготовление фасада и фундамента",
      "correct": false
     },
     {
      "text": "Начала строительства стен и монтажа плит перекрытий",
      "correct": false
     },
     {
      "text": "Обеспечения прерывности процесса",
      "correct": false
     },
     {
      "text": "Снижения уровня шума",
      "correct": false
     },
     {
      "text": "Наименование и объемы работ",
      "correct": true
     }
    ],
    "num": 67
   },
   {
    "question": "Что из перечисленного НЕ является обязательным элементом ведомости объёмов работ в календарном плане строительства?",
    "options": [
     {
      "text": "Наименование работ",
      "correct": false
     },
     {
      "text": "Объемы работ",
      "correct": false
     },
     {
      "text": "Единицы измерения",
      "correct": false
     },
     {
      "text": "История проектирования",
      "correct": true
     },
     {
      "text": "Ответственные исполнители",
      "correct": false
     }
    ],
    "num": 68
   },
   {
    "question": "Способность здания сохранять равновесие при внешних воздействиях называется",
    "options": [
     {
      "text": "устойчивостью",
      "correct": true
     },
     {
      "text": "долговечностью",
      "correct": false
     },
     {
      "text": "жесткостью",
      "correct": false
     },
     {
      "text": "огнестойкостью",
      "correct": false
     },
     {
      "text": "прочностью",
      "correct": false
     }
    ],
    "num": 69
   },
   {
    "question": "Сооружения, предназначенные для проживания людей.",
    "options": [
     {
      "text": "здания для постоянного или временного проживания",
      "correct": true
     },
     {
      "text": "здания для размещения различных производств",
      "correct": false
     },
     {
      "text": "здания для сельскохозяйственных нужд",
      "correct": false
     },
     {
      "text": "здания для социального обслуживания населения",
      "correct": false
     },
     {
      "text": "здания для общества",
      "correct": false
     }
    ],
    "num": 70
   },
   {
    "question": "Что подразумевается под «объемами работ» в контексте ведомости объемов работ?",
    "options": [
     {
      "text": "Количество работников, необходимых для выполнения работ",
      "correct": false
     },
     {
      "text": "Площадь строительного участка",
      "correct": false
     },
     {
      "text": "Количество материалов, необходимых для работ",
      "correct": false
     },
     {
      "text": "Количество работы, измеряемое в единицах объем, м³, м², штуки",
      "correct": true
     },
     {
      "text": "Прогнозируемая стоимость работ",
      "correct": false
     }
    ],
    "num": 71
   },
   {
    "question": "Какую задачу решает ведомость объемов работ в календарном плане строительства?",
    "options": [
     {
      "text": "Определение стоимости строительства",
      "correct": false
     },
     {
      "text": "Оценка рисков проекта",
      "correct": false
     },
     {
      "text": "Планирование и контроль сроков выполнения работ",
      "correct": true
     },
     {
      "text": "Анализ финансовых поступлений",
      "correct": false
     },
     {
      "text": "Определение источников финансирования",
      "correct": false
     }
    ],
    "num": 72
   },
   {
    "question": "Группа из нескольких рабочих разной квалификации",
    "options": [
     {
      "text": "звено",
      "correct": true
     },
     {
      "text": "штукатурщики",
      "correct": false
     },
     {
      "text": "маляры",
      "correct": false
     },
     {
      "text": "отделочники",
      "correct": false
     },
     {
      "text": "каменщики",
      "correct": false
     }
    ],
    "num": 73
   },
   {
    "question": "Что включает в себя раздел «ресурсы» в ведомости объемов работ?",
    "options": [
     {
      "text": "Название компании-застройщика",
      "correct": false
     },
     {
      "text": "Перечень всех строительных материалов и техники",
      "correct": true
     },
     {
      "text": "Условия финансирования проекта",
      "correct": false
     },
     {
      "text": "Список всех работников",
      "correct": false
     },
     {
      "text": "Описание архитектурных решений",
      "correct": false
     }
    ],
    "num": 74
   },
   {
    "question": "Какая единица измерения чаще всего используется для калькуляции трудовых затрат в строительстве?",
    "options": [
     {
      "text": "Кубические метры",
      "correct": false
     },
     {
      "text": "Человеко-часы",
      "correct": true
     },
     {
      "text": "Метрич",
      "correct": false
     },
     {
      "text": "Квадратные метры",
      "correct": false
     },
     {
      "text": "Штуки",
      "correct": false
     }
    ],
    "num": 75
   },
   {
    "question": "Какие данные необходимы для расчета трудовых затрат в строительном проекте?",
    "options": [
     {
      "text": "Стоимость материалов и оборудования",
      "correct": false
     },
     {
      "text": "Длительность рабочего дня и количество рабочих",
      "correct": true
     },
     {
      "text": "Количество рабочих часов для каждого вида работы",
      "correct": false
     },
     {
      "text": "Прогнозирование прибыли",
      "correct": false
     },
     {
      "text": "Распределение всех этапов строительства",
      "correct": false
     }
    ],
    "num": 76
   },
   {
    "question": "Что включает в себя строительный монтаж в процессе строительства?",
    "options": [
     {
      "text": "Проектирование зданий и сооружений",
      "correct": false
     },
     {
      "text": "Проведение геодезических изысканий",
      "correct": false
     },
     {
      "text": "Монтаж конструкций, включая стены, перекрытия и крышу",
      "correct": true
     },
     {
      "text": "Укладка дорожных покрытий",
      "correct": false
     },
     {
      "text": "Проведение отделочных работ",
      "correct": false
     }
    ],
    "num": 77
   },
   {
    "question": "Какая из следующих работ относится к строительным монтажным работам?",
    "options": [
     {
      "text": "Разработка проектной документации",
      "correct": false
     },
     {
      "text": "Установка сантехнического",
      "correct": false
     },
     {
      "text": "Выполнение земляных работ",
      "correct": false
     },
     {
      "text": "Производство теплоизоляции",
      "correct": false
     },
     {
      "text": "Монтаж оконных рам и дверей",
      "correct": true
     }
    ],
    "num": 78
   },
   {
    "question": "Что такое «строительно-монтажные работы»?",
    "options": [
     {
      "text": "Работы, связанные с проектированием и планированием строительства",
      "correct": false
     },
     {
      "text": "Работы по подготовке строительной площадки и обеспечению проектной",
      "correct": false
     },
     {
      "text": "Работы, связанные с установкой и монтажом конструктивных элементов зданий и сооружений",
      "correct": true
     },
     {
      "text": "Работы по благоустройству территории",
      "correct": false
     },
     {
      "text": "Работы по отделке и декоративному оформлению",
      "correct": false
     }
    ],
    "num": 79
   },
   {
    "question": "Какая из перечисленных операций является строительным монтажом?",
    "options": [
     {
      "text": "Составление проекта",
      "correct": false
     },
     {
      "text": "Установка лифтов и подъёмников",
      "correct": true
     },
     {
      "text": "Разметка строительного участка",
      "correct": false
     },
     {
      "text": "Залив",
      "correct": false
     },
     {
      "text": "Покраска стен",
      "correct": false
     }
    ],
    "num": 80
   },
   {
    "question": "Что включает в себя этап монтажных работ на строительной площадке?",
    "options": [
     {
      "text": "Проектирование архитектуры объекта",
      "correct": false
     },
     {
      "text": "Составление календарного плана",
      "correct": false
     },
     {
      "text": "Монтаж фундамента, стен, кровли и других конструкций",
      "correct": true
     },
     {
      "text": "Проведение технических исследований",
      "correct": false
     },
     {
      "text": "Благоустройство прилегающей территории",
      "correct": false
     }
    ],
    "num": 81
   },
   {
    "question": "Сочетание звеньев одной профессии, организованные для однородных процессов",
    "options": [
     {
      "text": "специализированная бригада",
      "correct": true
     },
     {
      "text": "специализированный штукатурщик",
      "correct": false
     },
     {
      "text": "специализированный маляр",
      "correct": false
     },
     {
      "text": "специализированный отделочний",
      "correct": false
     },
     {
      "text": "специализированный каменщик",
      "correct": false
     }
    ],
    "num": 82
   },
   {
    "question": "Какова основная цель строительных монтажных работ?",
    "options": [
     {
      "text": "Определить стоимость строительных материалов",
      "correct": false
     },
     {
      "text": "Завершить проектирование, краска гидроизоляции, теплоизоляции",
      "correct": false
     },
     {
      "text": "Строительство и установка конструкций, обеспечивающих безопасность и устойчивость здания",
      "correct": true
     },
     {
      "text": "Выполнить отделочные работы, обойные работы, покрасочные работы",
      "correct": false
     },
     {
      "text": "Осуществить благоустройство территории, благоустройство площадки",
      "correct": false
     }
    ],
    "num": 83
   },
   {
    "question": "Что является основной целью гидроизоляционных работ фундамента?",
    "options": [
     {
      "text": "Защита от механических повреждений",
      "correct": false
     },
     {
      "text": "Обеспечение теплоизоляции фундамента",
      "correct": false
     },
     {
      "text": "Предотвращение проникновения влаги в конструкцию фундамента",
      "correct": true
     },
     {
      "text": "Повышение прочности фундамента, учтойчивости фундамента",
      "correct": false
     },
     {
      "text": "Увлажнение грунта вокруг фундамента",
      "correct": false
     }
    ],
    "num": 84
   },
   {
    "question": "Какие материалы обычно используются для гидроизоляции фундамента?",
    "options": [
     {
      "text": "Стеклянные панели",
      "correct": false
     },
     {
      "text": "Полиуретановая краска и мембраны",
      "correct": true
     },
     {
      "text": "Лакокрасочные покрытия",
      "correct": false
     },
     {
      "text": "Термопластичные материалы",
      "correct": false
     },
     {
      "text": "Фибробетон",
      "correct": false
     }
    ],
    "num": 85
   },
   {
    "question": "Какой способ гидроизоляции фундамента считается наиболее эффективным при высоком уровне грунтовых вод?",
    "options": [
     {
      "text": "Применение битумных мастик",
      "correct": false
     },
     {
      "text": "Укладка гидроизоляционных мембран",
      "correct": true
     },
     {
      "text": "Использование цементных растворов",
      "correct": false
     },
     {
      "text": "Применение лакокрасочных покрытий",
      "correct": false
     },
     {
      "text": "Прокладка дренажной системы",
      "correct": false
     }
    ],
    "num": 86
   },
   {
    "question": "Работы по монтажу систем водо-, газо-, электроснабжения монтаж технологического оборудования и дротносятся к:",
    "options": [
     {
      "text": "специальным",
      "correct": true
     },
     {
      "text": "транспортным",
      "correct": false
     },
     {
      "text": "общестроительным",
      "correct": false
     },
     {
      "text": "заключительным",
      "correct": false
     },
     {
      "text": "вспомогательным",
      "correct": false
     }
    ],
    "num": 87
   },
   {
    "question": "Документ, разрабатываемый для определения наиболее эффективных методов выполнения строительно-монтажных работ",
    "options": [
     {
      "text": "технологическая карта",
      "correct": true
     },
     {
      "text": "проект производства работ",
      "correct": false
     },
     {
      "text": "календарный план",
      "correct": false
     },
     {
      "text": "стройгенплан",
      "correct": false
     },
     {
      "text": "объектная смета",
      "correct": false
     }
    ],
    "num": 88
   },
   {
    "question": "Какую информацию о рабочем процессе можно найти в технологической карте строительства?",
    "options": [
     {
      "text": "Защита от механических повреждений",
      "correct": false
     },
     {
      "text": "Описание необходимого оборудования и инструмента для выполнения работ",
      "correct": true
     },
     {
      "text": "Описание всех этапов и фаз строительства",
      "correct": false
     },
     {
      "text": "Инструкции по организации строительства",
      "correct": false
     },
     {
      "text": "Список всех участников строительного процесса",
      "correct": false
     }
    ],
    "num": 89
   },
   {
    "question": "Что такое нормирование в контексте технологической карты строительства?",
    "options": [
     {
      "text": "Установление сроков выполнения всех работ",
      "correct": false
     },
     {
      "text": "Установление стандартов безопасности на строительном объекте",
      "correct": false
     },
     {
      "text": "Определение норм расхода строительных материалов и трудозатрат",
      "correct": true
     },
     {
      "text": "Выбор оптимальных строительных технологий",
      "correct": false
     },
     {
      "text": "Распределение рабочих по строительным участкам",
      "correct": false
     }
    ],
    "num": 90
   },
   {
    "question": "Какие данные НЕ содержатся в технологической карте строительства?",
    "options": [
     {
      "text": "Описание последовательности выполнения строительных работ",
      "correct": false
     },
     {
      "text": "Список необходимых материалов и их количество",
      "correct": false
     },
     {
      "text": "Расчет стоимости строительных работ",
      "correct": true
     },
     {
      "text": "Нормы трудозатрат для выполнения работ",
      "correct": false
     },
     {
      "text": "Требования к качеству и безопасности выполнения работ",
      "correct": false
     }
    ],
    "num": 91
   },
   {
    "question": "Какую роль играет технологическая карта строительства в процессе выполнения работ?",
    "options": [
     {
      "text": "Она помогает определить общую стоимость проекта",
      "correct": false
     },
     {
      "text": "Она служит основой для составления графика работы строительной бригады",
      "correct": false
     },
     {
      "text": "Она служит инструментом для оперативного контроля за качеством выполнения работ",
      "correct": true
     },
     {
      "text": "Она используется для планирования сроков сдачи объекта",
      "correct": false
     },
     {
      "text": "Она фиксирует все изменения в проектной документации",
      "correct": false
     }
    ],
    "num": 92
   },
   {
    "question": "Что включает в себя технологическая карта строительства?",
    "options": [
     {
      "text": "План распределения рабочей силы на объекте",
      "correct": false
     },
     {
      "text": "Смету на все строительные работы",
      "correct": false
     },
     {
      "text": "Описание технологии выполнения отдельных видов работ, нормы расхода материалов и трудозатрат",
      "correct": true
     },
     {
      "text": "Календарный план всего строительства",
      "correct": false
     },
     {
      "text": "Пожарные инструкции для рабочих",
      "correct": false
     }
    ],
    "num": 93
   },
   {
    "question": "Что включает в себя отделочные работы в строительстве?",
    "options": [
     {
      "text": "Укладка фундамента",
      "correct": false
     },
     {
      "text": "Монтаж кровли",
      "correct": false
     },
     {
      "text": "Внешняя отделка фасада",
      "correct": false
     },
     {
      "text": "Прокладка инженерных сетей",
      "correct": false
     },
     {
      "text": "Покраска и отделка внутренних помещений",
      "correct": true
     }
    ],
    "num": 94
   },
   {
    "question": "Описание технологии выполнения отдельных видов работ, нормы расхода материалов и трудозатрат",
    "options": [
     {
      "text": "технологическая карта",
      "correct": true
     },
     {
      "text": "проект организации строителства",
      "correct": false
     },
     {
      "text": "проект производства работ",
      "correct": false
     },
     {
      "text": "строительная документация",
      "correct": false
     },
     {
      "text": "строительные нормы",
      "correct": false
     }
    ],
    "num": 95
   },
   {
    "question": "Какой материал чаще всего используется для отделки стен в жилых помещениях?",
    "options": [
     {
      "text": "Кирпич",
      "correct": false
     },
     {
      "text": "Обои",
      "correct": true
     },
     {
      "text": "Металлические панели",
      "correct": false
     },
     {
      "text": "Камень",
      "correct": false
     },
     {
      "text": "Линолеум",
      "correct": false
     }
    ],
    "num": 96
   },
   {
    "question": "Что из следующего является основным этапом при выполнении обойных работ?",
    "options": [
     {
      "text": "Монтажные работы",
      "correct": false
     },
     {
      "text": "Укладка плинтуса",
      "correct": false
     },
     {
      "text": "Штукатурка и подготовка",
      "correct": true
     },
     {
      "text": "Монтаж потолочных панелей",
      "correct": false
     },
     {
      "text": "Установка",
      "correct": false
     }
    ],
    "num": 97
   },
   {
    "question": "Какие работы включают в себя напольные отделочные работы?",
    "options": [
     {
      "text": "Установка окон",
      "correct": false
     },
     {
      "text": "Монтаж окон",
      "correct": false
     },
     {
      "text": "Укладка плитки или паркета",
      "correct": true
     },
     {
      "text": "Установка сантехнического оборудования",
      "correct": false
     },
     {
      "text": "Монтаж проводки",
      "correct": false
     }
    ],
    "num": 98
   },
   {
    "question": "Какие основные виды обоев существуют?",
    "options": [
     {
      "text": "Обои из пластика, металла и дерева",
      "correct": false
     },
     {
      "text": "Бумажные, виниловые, флизелиновые и текстильн",
      "correct": true
     },
     {
      "text": "Обои из ткани, металла и камня",
      "correct": false
     },
     {
      "text": "Виниловые и стекловолоконные",
      "correct": false
     },
     {
      "text": "Бумажные",
      "correct": false
     }
    ],
    "num": 99
   },
   {
    "question": "Что из следующего следует делать перед началом укладки обоев?",
    "options": [
     {
      "text": "Покрасить стены",
      "correct": false
     },
     {
      "text": "Нанести слой грунтовки для улучшения сцепления",
      "correct": true
     },
     {
      "text": "Установить мебель",
      "correct": false
     },
     {
      "text": "Монтаж оконных рам",
      "correct": false
     },
     {
      "text": "Произвести укладку плитки",
      "correct": false
     }
    ],
    "num": 100
   },
   {
    "question": "Как маркируется площадь",
    "options": [
     {
      "text": "S",
      "correct": true
     },
     {
      "text": "U",
      "correct": false
     },
     {
      "text": "T",
      "correct": false
     },
     {
      "text": "R",
      "correct": false
     },
     {
      "text": "E",
      "correct": false
     }
    ],
    "num": 101
   },
   {
    "question": "Как маркируется объем",
    "options": [
     {
      "text": "V",
      "correct": true
     },
     {
      "text": "Q",
      "correct": false
     },
     {
      "text": "M",
      "correct": false
     },
     {
      "text": "A",
      "correct": false
     },
     {
      "text": "B",
      "correct": false
     }
    ],
    "num": 102
   },
   {
    "question": "Как маркируется длина",
    "options": [
     {
      "text": "L",
      "correct": true
     },
     {
      "text": "D",
      "correct": false
     },
     {
      "text": "F",
      "correct": false
     },
     {
      "text": "G",
      "correct": false
     },
     {
      "text": "T",
      "correct": false
     }
    ],
    "num": 103
   },
   {
    "question": "Какой из перечисленных материалов используется для защиты и отделки пола?",
    "options": [
     {
      "text": "Пластиковые панели",
      "correct": false
     },
     {
      "text": "Линолеум, паркет, ковролин",
      "correct": true
     },
     {
      "text": "Обои",
      "correct": false
     },
     {
      "text": "Силикатный кирпич",
      "correct": false
     },
     {
      "text": "Гипсокартон",
      "correct": false
     }
    ],
    "num": 104
   },
   {
    "question": "Простая штукатурка выполняется толщиной до:",
    "options": [
     {
      "text": "12 мм",
      "correct": true
     },
     {
      "text": "10 мм",
      "correct": false
     },
     {
      "text": "20 мм",
      "correct": false
     },
     {
      "text": "40 мм",
      "correct": false
     },
     {
      "text": "30 мм",
      "correct": false
     }
    ],
    "num": 105
   },
   {
    "question": "Где применятся отделочный раствор?",
    "options": [
     {
      "text": "потолков",
      "correct": false
     },
     {
      "text": "для отделки внутренних стен",
      "correct": true
     },
     {
      "text": "кладки",
      "correct": false
     },
     {
      "text": "швов",
      "correct": false
     },
     {
      "text": "стяжки",
      "correct": false
     }
    ],
    "num": 106
   },
   {
    "question": "Толщина кирпичной наружней стены",
    "options": [
     {
      "text": "640",
      "correct": true
     },
     {
      "text": "800",
      "correct": false
     },
     {
      "text": "500",
      "correct": false
     },
     {
      "text": "200",
      "correct": false
     },
     {
      "text": "700",
      "correct": false
     }
    ],
    "num": 107
   },
   {
    "question": "Толщина кирпичной наружней стены",
    "options": [
     {
      "text": "510",
      "correct": true
     },
     {
      "text": "800",
      "correct": false
     },
     {
      "text": "500",
      "correct": false
     },
     {
      "text": "200",
      "correct": false
     },
     {
      "text": "700",
      "correct": false
     }
    ],
    "num": 108
   },
   {
    "question": "Толщина кирпичной внутренней стены",
    "options": [
     {
      "text": "100",
      "correct": false
     },
     {
      "text": "380",
      "correct": true
     },
     {
      "text": "500",
      "correct": false
     },
     {
      "text": "200",
      "correct": false
     },
     {
      "text": "700",
      "correct": false
     }
    ],
    "num": 109
   },
   {
    "question": "Обрызг, какой по счету слой штукатурного намета:",
    "options": [
     {
      "text": "1",
      "correct": true
     },
     {
      "text": "20",
      "correct": false
     },
     {
      "text": "30",
      "correct": false
     },
     {
      "text": "40",
      "correct": false
     },
     {
      "text": "50",
      "correct": false
     }
    ],
    "num": 110
   },
   {
    "question": "Толщина слоя накрывки:",
    "options": [
     {
      "text": "5 мм",
      "correct": false
     },
     {
      "text": "2 мм",
      "correct": true
     },
     {
      "text": "3 мм",
      "correct": false
     },
     {
      "text": "1 мм",
      "correct": false
     },
     {
      "text": "7 мм",
      "correct": false
     }
    ],
    "num": 111
   },
   {
    "question": "Грунт, какой по счету слой штукатурного покрытия:",
    "options": [
     {
      "text": "1",
      "correct": false
     },
     {
      "text": "3",
      "correct": false
     },
     {
      "text": "2",
      "correct": true
     },
     {
      "text": "5",
      "correct": false
     },
     {
      "text": "7",
      "correct": false
     }
    ],
    "num": 112
   },
   {
    "question": "Виды штукатурки по назначению:",
    "options": [
     {
      "text": "обычная, специальная, декоративная",
      "correct": true
     },
     {
      "text": "валик",
      "correct": false
     },
     {
      "text": "краскопульт",
      "correct": false
     },
     {
      "text": "макловица",
      "correct": false
     },
     {
      "text": "фасонный полутёрок",
      "correct": false
     }
    ],
    "num": 113
   },
   {
    "question": "Что из перечисленного НЕ является характеристикой, влияющей на выбор крана для строительного проекта?",
    "options": [
     {
      "text": "Грузоподъемность",
      "correct": false
     },
     {
      "text": "Высота подъема",
      "correct": false
     },
     {
      "text": "Транспортные характеристики",
      "correct": false
     },
     {
      "text": "Цвет крана",
      "correct": true
     },
     {
      "text": "Радиус работы",
      "correct": false
     }
    ],
    "num": 114
   },
   {
    "question": "Что важнее всего при эксплуатации строительного крана?",
    "options": [
     {
      "text": "Высокая скорость подъема груза",
      "correct": false
     },
     {
      "text": "Стабильность и безопасность работы крана",
      "correct": true
     },
     {
      "text": "Размер строительного участка",
      "correct": false
     },
     {
      "text": "Дальность действия крана",
      "correct": false
     },
     {
      "text": "Низкий уровень шума при работе",
      "correct": false
     }
    ],
    "num": 115
   },
   {
    "question": "Какая основная функция крана в строительстве?",
    "options": [
     {
      "text": "Обеспечивать освещение строительного участка",
      "correct": false
     },
     {
      "text": "Перемещать тяжелые строительные материалы на высоту",
      "correct": true
     },
     {
      "text": "Укладывать бетонные смеси",
      "correct": false
     },
     {
      "text": "Проводить земляные работы",
      "correct": false
     },
     {
      "text": "Размещать строительные машины на участке",
      "correct": false
     }
    ],
    "num": 116
   },
   {
    "question": "Какие виды кранов чаще всего используются в строительстве?",
    "options": [
     {
      "text": "Башенные, мобильные, автокраны",
      "correct": true
     },
     {
      "text": "Подъемные и не подъемные",
      "correct": false
     },
     {
      "text": "Жилые, транспортные, строительные",
      "correct": false
     },
     {
      "text": "Железнодорожные, автомобильные, воздушные",
      "correct": false
     },
     {
      "text": "Вертикальные, горизонтальные, платформенные",
      "correct": false
     }
    ],
    "num": 117
   },
   {
    "question": "Какое устройство используется для управления краном?",
    "options": [
     {
      "text": "Механи",
      "correct": false
     },
     {
      "text": "Крановый пульт управления",
      "correct": true
     },
     {
      "text": "Электронная схема",
      "correct": false
     },
     {
      "text": "Компьютерная систе",
      "correct": false
     },
     {
      "text": "Кабель управления",
      "correct": false
     }
    ],
    "num": 118
   },
   {
    "question": "Для чего используется башенный кран в строительстве?",
    "options": [
     {
      "text": "Для подъема и транспортировки материалов на короткие расстояния",
      "correct": false
     },
     {
      "text": "Для укладки плитки и паркета",
      "correct": false
     },
     {
      "text": "Для перемещения крупных конструкций и материалов на высоту",
      "correct": true
     },
     {
      "text": "Для транспортировки строительных машин",
      "correct": false
     },
     {
      "text": "Для выполнения земляных работ",
      "correct": false
     }
    ],
    "num": 119
   },
   {
    "question": "Какие краны чаще используются на промышленных предприятиях?",
    "options": [
     {
      "text": "Башенные краны",
      "correct": false
     },
     {
      "text": "Самоходные краны",
      "correct": false
     },
     {
      "text": "Стационарные краны",
      "correct": true
     },
     {
      "text": "Плавучие краны",
      "correct": false
     },
     {
      "text": "Краны специального назначения",
      "correct": false
     }
    ],
    "num": 120
   },
   {
    "question": "Какие типы самоходных кранов существуют?",
    "options": [
     {
      "text": "Башенные и козлов",
      "correct": false
     },
     {
      "text": "Гусеничные и колёсные",
      "correct": true
     },
     {
      "text": "Поворотные и неповоротные",
      "correct": false
     },
     {
      "text": "Стационарные и мобильные",
      "correct": false
     },
     {
      "text": "Мачтовые и плавучи",
      "correct": false
     }
    ],
    "num": 121
   },
   {
    "question": "Для чего применяются башенные краны?",
    "options": [
     {
      "text": "Для подъема материалов на высоту до 50 метров",
      "correct": false
     },
     {
      "text": "Для строительства высотных зданий и подъема грузов на высоту свыше 100 метров",
      "correct": true
     },
     {
      "text": "Для работы на труднопроходимых территориях",
      "correct": false
     },
     {
      "text": "Для работы на воде",
      "correct": false
     },
     {
      "text": "Для подъема и перемещения грузов по",
      "correct": false
     }
    ],
    "num": 122
   },
   {
    "question": "Какие краны используются для строительства объектов в нестандартных условиях, например, на воде или в горах?",
    "options": [
     {
      "text": "Башенные краны",
      "correct": false
     },
     {
      "text": "Стационарные краны",
      "correct": false
     },
     {
      "text": "Краны специального назначения",
      "correct": true
     },
     {
      "text": "Поворотные краны",
      "correct": false
     },
     {
      "text": "Самоходные краны",
      "correct": false
     }
    ],
    "num": 123
   },
   {
    "question": "Какие краны имеют возможность поворачиваться по своей оси?",
    "options": [
     {
      "text": "Неповоротные краны",
      "correct": false
     },
     {
      "text": "Малые краны",
      "correct": false
     },
     {
      "text": "Поворотные краны",
      "correct": true
     },
     {
      "text": "Гусеничные краны",
      "correct": false
     },
     {
      "text": "Башенные краны",
      "correct": false
     }
    ],
    "num": 124
   },
   {
    "question": "Какая грузоподъемность у малых кранов?",
    "options": [
     {
      "text": "От 50 до 100 тонн",
      "correct": false
     },
     {
      "text": "От 1 до 5 тонн",
      "correct": true
     },
     {
      "text": "До 50 тонн",
      "correct": false
     },
     {
      "text": "До 100 тонн",
      "correct": false
     },
     {
      "text": "Более 250 тонн",
      "correct": false
     }
    ],
    "num": 125
   },
   {
    "question": "Опасная зона, где возможно падение груза при установке и закреплении элементов",
    "options": [
     {
      "text": "обслуживания крана",
      "correct": true
     },
     {
      "text": "подкрановых путей",
      "correct": false
     },
     {
      "text": "монтажная",
      "correct": false
     },
     {
      "text": "дорог",
      "correct": false
     },
     {
      "text": "разгрузки конструкций",
      "correct": false
     }
    ],
    "num": 126
   },
   {
    "question": "Как называетсязона, где обслуживается кран и есть возможность падение груза при установке и закреплении элементов",
    "options": [
     {
      "text": "Опасная зона",
      "correct": true
     },
     {
      "text": "подкрановых путей",
      "correct": false
     },
     {
      "text": "монтажная",
      "correct": false
     },
     {
      "text": "дорог",
      "correct": false
     },
     {
      "text": "разгрузки конструкций",
      "correct": false
     }
    ],
    "num": 127
   },
   {
    "question": "Руководитель строительства порученных участку объектов",
    "options": [
     {
      "text": "начальник участка",
      "correct": true
     },
     {
      "text": "бригадир",
      "correct": false
     },
     {
      "text": "мастер",
      "correct": false
     },
     {
      "text": "прораб",
      "correct": false
     },
     {
      "text": "главный инженер",
      "correct": false
     }
    ],
    "num": 128
   },
   {
    "question": "Кто из перечисленных является руководителем бригады и следит за качеством исполнения задач?",
    "options": [
     {
      "text": "Прораб",
      "correct": false
     },
     {
      "text": "Мастер",
      "correct": false
     },
     {
      "text": "Бригадир",
      "correct": true
     },
     {
      "text": "Каменщик",
      "correct": false
     },
     {
      "text": "Сварщик",
      "correct": false
     }
    ],
    "num": 129
   },
   {
    "question": "Кто из этих специалистов отвечает за организацию рабочего процесса на участке и распределение задач между бригадами?",
    "options": [
     {
      "text": "Электрик",
      "correct": false
     },
     {
      "text": "Мастер",
      "correct": true
     },
     {
      "text": "Бригадир",
      "correct": false
     },
     {
      "text": "Прораб",
      "correct": false
     },
     {
      "text": "Каменщик",
      "correct": false
     }
    ],
    "num": 130
   },
   {
    "question": "Кто является главным на строительной площадке, следит за рабочими, закупает материалы и управляет проектом?",
    "options": [
     {
      "text": "Плотник",
      "correct": false
     },
     {
      "text": "Прораб",
      "correct": true
     },
     {
      "text": "Сантехник",
      "correct": false
     },
     {
      "text": "Каменщик",
      "correct": false
     },
     {
      "text": "Электрик",
      "correct": false
     }
    ],
    "num": 131
   },
   {
    "question": "Кто выполняет монтаж каменных и бетонных конструкций?",
    "options": [
     {
      "text": "Штукатур",
      "correct": false
     },
     {
      "text": "Плотник",
      "correct": false
     },
     {
      "text": "Электрик",
      "correct": false
     },
     {
      "text": "Каменщик",
      "correct": true
     },
     {
      "text": "Бетонщик",
      "correct": false
     }
    ],
    "num": 132
   },
   {
    "question": "Кто работает с бетоном при создании фундаментов и конструкций?",
    "options": [
     {
      "text": "Электрик",
      "correct": false
     },
     {
      "text": "Сварщик",
      "correct": false
     },
     {
      "text": "Бетонщик",
      "correct": true
     },
     {
      "text": "Каменщик",
      "correct": false
     },
     {
      "text": "Маляр",
      "correct": false
     }
    ],
    "num": 133
   },
   {
    "question": "Кто соединяет металлические конструкции методом сварки?",
    "options": [
     {
      "text": "Сварщик",
      "correct": true
     },
     {
      "text": "Плотник",
      "correct": false
     },
     {
      "text": "Электрик",
      "correct": false
     },
     {
      "text": "Каменщик",
      "correct": false
     },
     {
      "text": "Сантехник",
      "correct": false
     }
    ],
    "num": 134
   },
   {
    "question": "Кто занимается изготовлением и установкой деревянных конструкций?",
    "options": [
     {
      "text": "Электрики",
      "correct": false
     },
     {
      "text": "Плотник",
      "correct": true
     },
     {
      "text": "Бетонщик",
      "correct": false
     },
     {
      "text": "Каменщик",
      "correct": false
     },
     {
      "text": "Мастер",
      "correct": false
     }
    ],
    "num": 135
   },
   {
    "question": "Кто отвечает за монтаж и обслуживание систем водоснабжения, отопления и канализации?",
    "options": [
     {
      "text": "Мастер",
      "correct": false
     },
     {
      "text": "Бригадир",
      "correct": false
     },
     {
      "text": "Электрик",
      "correct": false
     },
     {
      "text": "Сантехник",
      "correct": true
     },
     {
      "text": "Каменщик",
      "correct": false
     }
    ],
    "num": 136
   },
   {
    "question": "Что должен выполнять субъект, осуществляющий строительство в отношении рабочей документации?",
    "options": [
     {
      "text": "Проектировать строительные работы",
      "correct": false
     },
     {
      "text": "Проводить оценку стоимости строительства",
      "correct": false
     },
     {
      "text": "Выполнять входной контроль переданной рабочей документации",
      "correct": true
     },
     {
      "text": "Создавать проект организации строительства",
      "correct": false
     },
     {
      "text": "Создавать и контролировать выполнение работ по графику",
      "correct": false
     }
    ],
    "num": 137
   },
   {
    "question": "Какой срок устанавливается для выполнения входного контроля проектной документации?",
    "options": [
     {
      "text": "По усмотрению строителя",
      "correct": false
     },
     {
      "text": "Устанавливается в договоре",
      "correct": true
     },
     {
      "text": "30 дней с момента получения документации",
      "correct": false
     },
     {
      "text": "1 месяц с начала строительства",
      "correct": false
     },
     {
      "text": "По определению проектировщиком",
      "correct": false
     }
    ],
    "num": 138
   },
   {
    "question": "Кому передается перечень выявленных недостатков в проектной документации?",
    "options": [
     {
      "text": "Генеральному подрядчику",
      "correct": false
     },
     {
      "text": "Работникам проекта",
      "correct": false
     },
     {
      "text": "Застройщику, заказчику",
      "correct": true
     },
     {
      "text": "Государственным органам",
      "correct": false
     },
     {
      "text": "Работникам строительной организации",
      "correct": false
     }
    ],
    "num": 139
   },
   {
    "question": "Какие документы относятся к организационно-технологической документации?",
    "options": [
     {
      "text": "Проект организации строительства",
      "correct": true
     },
     {
      "text": "Проект работ",
      "correct": false
     },
     {
      "text": "Документы по охране труда",
      "correct": false
     },
     {
      "text": "Проект благоустройства",
      "correct": false
     },
     {
      "text": "Проект качества",
      "correct": false
     }
    ],
    "num": 140
   },
   {
    "question": "Какой документ является обязательным для заказчика и подрядных организаций?",
    "options": [
     {
      "text": "Проект работ",
      "correct": false
     },
     {
      "text": "Проект организации строительства",
      "correct": true
     },
     {
      "text": "Рабочий проект",
      "correct": false
     },
     {
      "text": "Проект безопасности, пожаробезопасности",
      "correct": false
     },
     {
      "text": "Проект охраны труда",
      "correct": false
     }
    ],
    "num": 141
   },
   {
    "question": "Какой документ является основанием для разработки проекта производства работ?",
    "options": [
     {
      "text": "Проект организации строительства",
      "correct": true
     },
     {
      "text": "Рабочая документация",
      "correct": false
     },
     {
      "text": "Проект бюджета строительства",
      "correct": false
     },
     {
      "text": "Договор с подрядчиком",
      "correct": false
     },
     {
      "text": "Смета на строительство",
      "correct": false
     }
    ],
    "num": 142
   },
   {
    "question": "Какое нормативное значение для глубины заложения фундаментов в условиях промышленных объектов согласно СП 50.13330.2012 (СП 22.13330)?",
    "options": [
     {
      "text": "0,5 м",
      "correct": false
     },
     {
      "text": "1,2 м",
      "correct": false
     },
     {
      "text": "2,0 м",
      "correct": true
     },
     {
      "text": "3,1 м",
      "correct": false
     },
     {
      "text": "4,2 м",
      "correct": false
     }
    ],
    "num": 143
   },
   {
    "question": "Согласно СНиП 2.02.01-83 (с изменениями), какая минимальная ширина подошвы фундамента для обычных домов должна составлять?",
    "options": [
     {
      "text": "0,5 м",
      "correct": false
     },
     {
      "text": "0,8 м",
      "correct": true
     },
     {
      "text": "1,0 м",
      "correct": false
     },
     {
      "text": "1,5 м",
      "correct": false
     },
     {
      "text": "1,3м",
      "correct": false
     }
    ],
    "num": 144
   },
   {
    "question": "В соответствии с СП 22.13330.2016, максимальная допускаемая осадка фундамента здания при эксплуатации не должна превышать:",
    "options": [
     {
      "text": "6 мм",
      "correct": false
     },
     {
      "text": "10 мм",
      "correct": false
     },
     {
      "text": "15 мм",
      "correct": true
     },
     {
      "text": "20 мм",
      "correct": false
     },
     {
      "text": "28 мм",
      "correct": false
     }
    ],
    "num": 145
   },
   {
    "question": "В каком случае допускается использование свайных фундаментов, согласно СНиП 2.02.01-83?",
    "options": [
     {
      "text": "При глубоком залегании грунтовых вод",
      "correct": false
     },
     {
      "text": "При слабых и сильно сжимаемых грунтах",
      "correct": true
     },
     {
      "text": "При строительстве высотных зданий",
      "correct": false
     },
     {
      "text": "При строительстве частных домов",
      "correct": false
     },
     {
      "text": "При высоком уровне грунтовых вод",
      "correct": false
     }
    ],
    "num": 146
   },
   {
    "question": "Согласно ГОСТ 19804-89, максимальная длина буронабивной сваи не должна превышать:",
    "options": [
     {
      "text": "15 м",
      "correct": false
     },
     {
      "text": "20 м",
      "correct": false
     },
     {
      "text": "25 м",
      "correct": true
     },
     {
      "text": "30 м",
      "correct": false
     },
     {
      "text": "35 м",
      "correct": false
     }
    ],
    "num": 147
   },
   {
    "question": "Согласно СП 70.13330.2012, максимальная длина плиты перекрытия, устанавливаемая для стандартных жилых зданий, не должна превышать:",
    "options": [
     {
      "text": "3 м",
      "correct": false
     },
     {
      "text": "6 м",
      "correct": true
     },
     {
      "text": "9 м",
      "correct": false
     },
     {
      "text": "13 м",
      "correct": false
     },
     {
      "text": "15 м",
      "correct": false
     }
    ],
    "num": 148
   },
   {
    "question": "Согласно СНиП 3.03.01-87, допустимый прогиб плиты перекрытия при нагрузке не должен превышать:",
    "options": [
     {
      "text": "1/300 от пролета",
      "correct": true
     },
     {
      "text": "1/200 от пролета",
      "correct": false
     },
     {
      "text": "1/100 от пролета",
      "correct": false
     },
     {
      "text": "1/400 от пролета",
      "correct": false
     },
     {
      "text": "1/500 от пролета",
      "correct": false
     }
    ],
    "num": 149
   },
   {
    "question": "В соответствии с ГОСТ 19804-89, максимальная длина плиты перекрытия для многоэтажных жилых зданий составляет:",
    "options": [
     {
      "text": "6 м",
      "correct": false
     },
     {
      "text": "9 м",
      "correct": false
     },
     {
      "text": "12 м",
      "correct": true
     },
     {
      "text": "15 м",
      "correct": false
     },
     {
      "text": "18 м",
      "correct": false
     }
    ],
    "num": 150
   },
   {
    "question": "Согласно СНиП 2.03.13-88, максимальная нагрузка на плиту перекрытия в жилых зданиях, по нормативам, составляет:",
    "options": [
     {
      "text": "250 кг/м²",
      "correct": false
     },
     {
      "text": "350 кг/м²",
      "correct": false
     },
     {
      "text": "500 кг/м²",
      "correct": true
     },
     {
      "text": "700 кг/м²",
      "correct": false
     },
     {
      "text": "1000 кг/м²",
      "correct": false
     }
    ],
    "num": 151
   },
   {
    "question": "Согласно СП 50.13330.2012, какие минимальные размеры по высоте плиты перекрытия должны быть для зданий высотой до 4 этажей?",
    "options": [
     {
      "text": "120 мм",
      "correct": false
     },
     {
      "text": "150 мм",
      "correct": true
     },
     {
      "text": "200 мм",
      "correct": false
     },
     {
      "text": "240 мм",
      "correct": false
     },
     {
      "text": "300 мм",
      "correct": false
     }
    ],
    "num": 152
   },
   {
    "question": "В соответствии с ГОСТ 25615-89, стандартная длина плиты перекрытия для производственного здания (например, складов) может достигать:",
    "options": [
     {
      "text": "17 м",
      "correct": false
     },
     {
      "text": "19 м",
      "correct": false
     },
     {
      "text": "11 м",
      "correct": false
     },
     {
      "text": "12 м",
      "correct": true
     },
     {
      "text": "13 м",
      "correct": false
     }
    ],
    "num": 153
   },
   {
    "question": "Согласно СНиП 3.03.01-87, допустимая осадка плиты перекрытия в процессе монтажа не должна превышать:",
    "options": [
     {
      "text": "9 мм",
      "correct": false
     },
     {
      "text": "5 мм",
      "correct": true
     },
     {
      "text": "6 мм",
      "correct": false
     },
     {
      "text": "8 мм",
      "correct": false
     },
     {
      "text": "4 мм",
      "correct": false
     }
    ],
    "num": 154
   },
   {
    "question": "Согласно СНиП 21-01-97, минимальное расстояние между зданиями для обеспечения пожарной безопасности (для зданий 1 категории) должно составлять:",
    "options": [
     {
      "text": "3 м",
      "correct": false
     },
     {
      "text": "6 м",
      "correct": true
     },
     {
      "text": "9 м",
      "correct": false
     },
     {
      "text": "11 м",
      "correct": false
     },
     {
      "text": "15 м",
      "correct": false
     }
    ],
    "num": 155
   },
   {
    "question": "В соответствии с НПБ 110-03, минимальная ширина прохода для эвакуации людей из здания должна составлять не менее:",
    "options": [
     {
      "text": "0,7 м",
      "correct": false
     },
     {
      "text": "1,3 м",
      "correct": false
     },
     {
      "text": "1,2 м",
      "correct": true
     },
     {
      "text": "1,5 м",
      "correct": false
     },
     {
      "text": "2,1 м",
      "correct": false
     }
    ],
    "num": 156
   },
   {
    "question": "Согласно ПБ 03-384-03, максимальное время эвакуации людей из многоквартирных домов (при категории опасности II) не должно превышать:",
    "options": [
     {
      "text": "2 минуты",
      "correct": false
     },
     {
      "text": "5 минут",
      "correct": false
     },
     {
      "text": "7 минут",
      "correct": true
     },
     {
      "text": "10 минут",
      "correct": false
     },
     {
      "text": "12 минут",
      "correct": false
     }
    ],
    "num": 157
   },
   {
    "question": "В соответствии с СП 5.13130.2009, площадь эвакуационного выхода на одного человека в общественных зданиях не должна быть меньше:",
    "options": [
     {
      "text": "0,05 м²",
      "correct": false
     },
     {
      "text": "0,08 м²",
      "correct": true
     },
     {
      "text": "0,11 м²",
      "correct": false
     },
     {
      "text": "0,15 м²",
      "correct": false
     },
     {
      "text": "0,23 м²",
      "correct": false
     }
    ],
    "num": 158
   },
   {
    "question": "Согласно СНиП 21-01-97, для огнестойкости несущих конструкций зданий 1-й категории (наиболее пожароопасных) минимальное время огнестойкости должно составлять:",
    "options": [
     {
      "text": "30 минут",
      "correct": false
     },
     {
      "text": "260 минут",
      "correct": false
     },
     {
      "text": "90 минут",
      "correct": false
     },
     {
      "text": "120 минут",
      "correct": true
     },
     {
      "text": "180 минут",
      "correct": false
     }
    ],
    "num": 159
   },
   {
    "question": "В соответствии с ГОСТ 30247.0-94, минимальная ширина лестницы для эвакуации людей из здания должна быть не менее:",
    "options": [
     {
      "text": "0,6 м",
      "correct": false
     },
     {
      "text": "0,8 м",
      "correct": false
     },
     {
      "text": "1,0 м",
      "correct": true
     },
     {
      "text": "1,2 м",
      "correct": false
     },
     {
      "text": "1,5 м",
      "correct": false
     }
    ],
    "num": 160
   },
   {
    "question": "Согласно НПБ 110-03, для зданий с высотой более 28 м, количество лестничных клеток, обеспечивающих эвакуацию, должно быть не менее:",
    "options": [
     {
      "text": "1",
      "correct": false
     },
     {
      "text": "2",
      "correct": true
     },
     {
      "text": "3",
      "correct": false
     },
     {
      "text": "7",
      "correct": false
     },
     {
      "text": "5",
      "correct": false
     }
    ],
    "num": 161
   },
   {
    "question": "Согласно СНиП 12-03-2001, при проведении строительных работ в зданиях, имеющих деревянные конструкции, расстояние от источников открытого огня до конструкций должно быть не менее:",
    "options": [
     {
      "text": "1 м",
      "correct": false
     },
     {
      "text": "2 м",
      "correct": false
     },
     {
      "text": "3 м",
      "correct": false
     },
     {
      "text": "5 м",
      "correct": false
     },
     {
      "text": "7 м",
      "correct": false
     }
    ],
    "num": 162
   },
   {
    "question": "В соответствии с ПБ 03-384-03, на строительных площадках, где осуществляется сварка и резка металлов, должно быть предусмотрено расстояние между огнезащитными средствами и источниками огня не менее:",
    "options": [
     {
      "text": "2 м",
      "correct": false
     },
     {
      "text": "5 м",
      "correct": false
     },
     {
      "text": "10 м",
      "correct": true
     },
     {
      "text": "15 м",
      "correct": false
     },
     {
      "text": "20 м",
      "correct": false
     }
    ],
    "num": 163
   },
   {
    "question": "Согласно СНиП 21-01-97, максимальное количество людей, работающих на строительной площадке и использующих открытый огонь, не должно превышать:",
    "options": [
     {
      "text": "5 человек",
      "correct": false
     },
     {
      "text": "10 человек",
      "correct": false
     },
     {
      "text": "15 человек",
      "correct": true
     },
     {
      "text": "20 человек",
      "correct": false
     },
     {
      "text": "25 человек",
      "correct": false
     }
    ],
    "num": 164
   },
   {
    "question": "В соответствии с НПБ 105-03, при проведении строительных работ с использованием горючих материалов, на площадке должно быть организовано не менее:",
    "options": [
     {
      "text": "1 огнетушителя на 40 м²",
      "correct": false
     },
     {
      "text": "1 огнетушителя на 50 м²",
      "correct": true
     },
     {
      "text": "1 огнетушителя на 60 м²",
      "correct": false
     },
     {
      "text": "1 огнетушителя на 20 м²",
      "correct": false
     },
     {
      "text": "1 огнетушителя на 80 м²",
      "correct": false
     }
    ],
    "num": 165
   },
   {
    "question": "Согласно СНиП 12-03-2001, при монтаже электропроводки на строительных площадках, проводники должны быть прокладываться на высоте не менее:",
    "options": [
     {
      "text": "2,2 м",
      "correct": false
     },
     {
      "text": "1,5 м",
      "correct": true
     },
     {
      "text": "2 м",
      "correct": false
     },
     {
      "text": "2,6 м",
      "correct": false
     },
     {
      "text": "4 м",
      "correct": false
     }
    ],
    "num": 166
   },
   {
    "question": "Свайные фундаменты устраивают:",
    "options": [
     {
      "text": "при залегании в верхней части основания слабых грунтов",
      "correct": true
     },
     {
      "text": "в кирпичи, уложенным длинной стороной вдоль стены",
      "correct": false
     },
     {
      "text": "в конструкцию из кирпича, уложенных на растворе",
      "correct": false
     },
     {
      "text": "в мерзлых грунтах",
      "correct": false
     },
     {
      "text": "в глинистых грунтах",
      "correct": false
     }
    ],
    "num": 167
   },
   {
    "question": "Несущей конструкцией балкона служит",
    "options": [
     {
      "text": "плита, защемленная в стену",
      "correct": true
     },
     {
      "text": "ригель, ограждающая перед кровлем",
      "correct": false
     },
     {
      "text": "фундамент, закрытая",
      "correct": false
     },
     {
      "text": "плита перекрытия",
      "correct": false
     },
     {
      "text": "балка",
      "correct": false
     }
    ],
    "num": 168
   },
   {
    "question": "Конструкцию из кирпича, уложенных на растворе, называют",
    "options": [
     {
      "text": "кладка",
      "correct": true
     },
     {
      "text": "забутка",
      "correct": false
     },
     {
      "text": "расшивка",
      "correct": false
     },
     {
      "text": "ложок",
      "correct": false
     },
     {
      "text": "перевязка",
      "correct": false
     }
    ],
    "num": 169
   },
   {
    "question": "Кирпичи, уложенные длинной стороной вдоль стены, образуют",
    "options": [
     {
      "text": "ложковый ряд",
      "correct": true
     },
     {
      "text": "перевязку",
      "correct": false
     },
     {
      "text": "кладку",
      "correct": false
     },
     {
      "text": "забутку",
      "correct": false
     },
     {
      "text": "расшивку",
      "correct": false
     }
    ],
    "num": 170
   },
   {
    "question": "Вертикальные ненесущие ограждающие конструкции, разделяющие помещения",
    "options": [
     {
      "text": "перегородки",
      "correct": true
     },
     {
      "text": "колонны",
      "correct": false
     },
     {
      "text": "стены",
      "correct": false
     },
     {
      "text": "двери",
      "correct": false
     },
     {
      "text": "окна",
      "correct": false
     }
    ],
    "num": 171
   },
   {
    "question": "Крыша с наклонной поверхностью кровли называется",
    "options": [
     {
      "text": "скатная",
      "correct": true
     },
     {
      "text": "эксплуатируемая",
      "correct": false
     },
     {
      "text": "совмещенная",
      "correct": false
     },
     {
      "text": "плоская",
      "correct": false
     },
     {
      "text": "сборная железобетонная",
      "correct": false
     }
    ],
    "num": 172
   },
   {
    "question": "Виды осей здания в плане",
    "options": [
     {
      "text": "Продольные и поперечные",
      "correct": true
     },
     {
      "text": "Размерные и не размерные",
      "correct": false
     },
     {
      "text": "Наклонная, не наклонная",
      "correct": false
     },
     {
      "text": "Подземная, надземная",
      "correct": false
     }
    ],
    "num": 173
   },
   {
    "question": "Подземная часть здания, воспринимающая нагрузки от вышележащих конструкции и передающая их на основание",
    "options": [
     {
      "text": "фундамент",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     },
     {
      "text": "опора",
      "correct": false
     }
    ],
    "num": 174
   },
   {
    "question": "Наклонные балки на двух опорах в чердачной крыше называются",
    "options": [
     {
      "text": "стропила",
      "correct": true
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "архитектура",
      "correct": false
     },
     {
      "text": "фасад",
      "correct": false
     },
     {
      "text": "стена",
      "correct": false
     }
    ],
    "num": 175
   },
   {
    "question": "Несущая часть совмещенной крыши",
    "options": [
     {
      "text": "плита покрытия",
      "correct": true
     },
     {
      "text": "пароизоляция",
      "correct": false
     },
     {
      "text": "рулонный ковер из четырех слоев рубероида",
      "correct": false
     },
     {
      "text": "выравнивающая стяжка",
      "correct": false
     },
     {
      "text": "защитный слой из гравия, втопленный в битумную мастику",
      "correct": false
     }
    ],
    "num": 176
   },
   {
    "question": "Размер двухмаршевой лестницы",
    "options": [
     {
      "text": "300* 150 мм",
      "correct": true
     },
     {
      "text": "150*150 мм",
      "correct": false
     },
     {
      "text": "300*300 мм",
      "correct": false
     },
     {
      "text": "250*250 мм",
      "correct": false
     },
     {
      "text": "250*150 мм",
      "correct": false
     }
    ],
    "num": 177
   },
   {
    "question": "Какие фундаменты устраивают под несущие стены гражданских зданий:",
    "options": [
     {
      "text": "ленточные фундаменты",
      "correct": true
     },
     {
      "text": "фундаменты в здании",
      "correct": false
     },
     {
      "text": "отдельные фундаменты",
      "correct": false
     },
     {
      "text": "массивные фундаменты",
      "correct": false
     },
     {
      "text": "свайные фундаменты",
      "correct": false
     }
    ],
    "num": 178
   },
   {
    "question": "Типы зданий по конструктивности",
    "options": [
     {
      "text": "Бескаркасный, каркасный, с неполным каркасом",
      "correct": true
     },
     {
      "text": "Каркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный, каркасный",
      "correct": false
     },
     {
      "text": "Бескаркасный , смешанный",
      "correct": false
     },
     {
      "text": "Бескаркасный , с неполным каркасом",
      "correct": false
     }
    ],
    "num": 179
   },
   {
    "question": "Отверстие, оставленное в стенах или перегородках",
    "options": [
     {
      "text": "дверной проем",
      "correct": true
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "простенок",
      "correct": false
     },
     {
      "text": "здание",
      "correct": false
     },
     {
      "text": "крыша",
      "correct": false
     }
    ],
    "num": 180
   },
   {
    "question": "Завершающий элемент здания, защищающий его от внешней среды",
    "options": [
     {
      "text": "крыша",
      "correct": true
     },
     {
      "text": "стена",
      "correct": false
     },
     {
      "text": "перекрытие",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 181
   },
   {
    "question": "По способу возведения бетонные и железобетонные конструкции могут быть",
    "options": [
     {
      "text": "сборные, монолитные",
      "correct": true
     },
     {
      "text": "каменные",
      "correct": false
     },
     {
      "text": "каменные, сборные",
      "correct": false
     },
     {
      "text": "сборно-монолитные, каменные",
      "correct": false
     },
     {
      "text": "каменные, монолитные",
      "correct": false
     }
    ],
    "num": 182
   },
   {
    "question": "Ряды кладки, выходящие на фасадную поверхность, называют",
    "options": [
     {
      "text": "лицевая верста",
      "correct": true
     },
     {
      "text": "тычковый ряд",
      "correct": false
     },
     {
      "text": "ложковый ряд",
      "correct": false
     },
     {
      "text": "лестница",
      "correct": false
     },
     {
      "text": "фундамент",
      "correct": false
     }
    ],
    "num": 183
   },
   {
    "question": "Участок стены, расположенный между проемами, называется",
    "options": [
     {
      "text": "простенок",
      "correct": true
     },
     {
      "text": "цоколь",
      "correct": false
     },
     {
      "text": "проем",
      "correct": false
     },
     {
      "text": "карниз",
      "correct": false
     },
     {
      "text": "перемычка",
      "correct": false
     }
    ],
    "num": 184
   },
   {
    "question": "Подвижное ограждение в проеме стены",
    "options": [
     {
      "text": "дверь",
      "correct": true
     },
     {
      "text": "плита",
      "correct": false
     },
     {
      "text": "окно",
      "correct": false
     },
     {
      "text": "ригель",
      "correct": false
     },
     {
      "text": "перегородка",
      "correct": false
     }
    ],
    "num": 185
   },
   {
    "question": "Как вычслить объем 2-му измерениями",
    "options": [
     {
      "text": "V=Sxh",
      "correct": true
     },
     {
      "text": "V=LxB",
      "correct": false
     },
     {
      "text": "V=Bxh",
      "correct": false
     },
     {
      "text": "V=Lxh",
      "correct": false
     },
     {
      "text": "V=L/h",
      "correct": false
     }
    ],
    "num": 186
   },
   {
    "question": "Формула площади",
    "options": [
     {
      "text": "S=Sxh",
      "correct": true
     },
     {
      "text": "S=LxB",
      "correct": false
     },
     {
      "text": "S=B/h",
      "correct": false
     },
     {
      "text": "S=L/h",
      "correct": false
     },
     {
      "text": "S=L/h",
      "correct": false
     }
    ],
    "num": 187
   },
   {
    "question": "Формула объема",
    "options": [
     {
      "text": "V= LxBxh",
      "correct": true
     },
     {
      "text": "V=LxB",
      "correct": false
     },
     {
      "text": "V=Bxh",
      "correct": false
     },
     {
      "text": "V=Lxh",
      "correct": false
     },
     {
      "text": "V= L+B-h",
      "correct": false
     }
    ],
    "num": 188
   },
   {
    "question": "Единица измерения объема",
    "options": [
     {
      "text": "м.куб",
      "correct": true
     },
     {
      "text": "м.кв",
      "correct": false
     },
     {
      "text": "см",
      "correct": false
     },
     {
      "text": "м",
      "correct": false
     },
     {
      "text": "литр",
      "correct": false
     }
    ],
    "num": 189
   },
   {
    "question": "Единица измерения квадрата",
    "options": [
     {
      "text": "м.куб",
      "correct": false
     },
     {
      "text": "м.кв",
      "correct": true
     },
     {
      "text": "см",
      "correct": false
     },
     {
      "text": "м",
      "correct": false
     },
     {
      "text": "литр",
      "correct": false
     }
    ],
    "num": 190
   },
   {
    "question": "Масса одного стандартного силикатного кирпича (250х120х65)",
    "options": [
     {
      "text": "3,5 кг",
      "correct": true
     },
     {
      "text": "3,2 кг",
      "correct": false
     },
     {
      "text": "3,4 кг",
      "correct": false
     },
     {
      "text": "3,6 кг",
      "correct": false
     },
     {
      "text": "3,8 кг",
      "correct": false
     }
    ],
    "num": 191
   },
   {
    "question": "Для 1 м² кладки сколько требуется кирпичей (в зависимости от толщины шва).",
    "options": [
     {
      "text": "50-55 кирпичей",
      "correct": true
     },
     {
      "text": "50-54 кирпичей",
      "correct": false
     },
     {
      "text": "50-56 кирпичей",
      "correct": false
     },
     {
      "text": "50-58 кирпичей",
      "correct": false
     },
     {
      "text": "50-52 кирпичей",
      "correct": false
     }
    ],
    "num": 192
   },
   {
    "question": "Объем одного стандартного силикатного кирпича (250х120х65)",
    "options": [
     {
      "text": "V=0,00195м3",
      "correct": true
     },
     {
      "text": "V=0,00196м3",
      "correct": false
     },
     {
      "text": "V=0,00194м3",
      "correct": false
     },
     {
      "text": "V=0,00198м3",
      "correct": false
     },
     {
      "text": "V=0,00192м3",
      "correct": false
     }
    ],
    "num": 193
   },
   {
    "question": "на 1 м³ для одинарной кладки сколько кирпичей необходимо?",
    "options": [
     {
      "text": "около 395 кирпичей",
      "correct": true
     },
     {
      "text": "около 394 кирпичей",
      "correct": false
     },
     {
      "text": "около 396 кирпичей",
      "correct": false
     },
     {
      "text": "около 398 кирпичей",
      "correct": false
     },
     {
      "text": "около 392 кирпичей",
      "correct": false
     }
    ],
    "num": 194
   },
   {
    "question": "на 1 м³ для полуторной кладки сколько кирпичей необходимо?",
    "options": [
     {
      "text": "около 590 кирпичей",
      "correct": true
     },
     {
      "text": "около 591 кирпичей",
      "correct": false
     },
     {
      "text": "около 599 кирпичей",
      "correct": false
     },
     {
      "text": "около 597 кирпичей",
      "correct": false
     },
     {
      "text": "около 596 кирпичей",
      "correct": false
     }
    ],
    "num": 195
   },
   {
    "question": "Если длина помещения составляет 8 метров, а ширина — 6 метров, какова его площадь?",
    "options": [
     {
      "text": "48 кв. м",
      "correct": true
     },
     {
      "text": "15 кв. м",
      "correct": false
     },
     {
      "text": "19 кв. м",
      "correct": false
     },
     {
      "text": "17 кв. м",
      "correct": false
     },
     {
      "text": "47 кв. м",
      "correct": false
     }
    ],
    "num": 196
   },
   {
    "question": "Как высчитывать котлован с наклонными стенками",
    "options": [
     {
      "text": "V=1/3​×площадь основания×высота",
      "correct": true
     },
     {
      "text": "V=1/2​×площадь основания×высота",
      "correct": false
     },
     {
      "text": "V=1/4​×площадь основания×высота",
      "correct": false
     },
     {
      "text": "V=1/6​×площадь основания×высота",
      "correct": false
     },
     {
      "text": "V=1/8​×площадь основания×высота",
      "correct": false
     }
    ],
    "num": 197
   },
   {
    "question": "При расчёте гидроизоляции для фундамента, если площадь фундамента составляет 100 м², а один рулон гидроизоляции покрывает 10 м², сколько рулонов потребуется для покрытия?",
    "options": [
     {
      "text": "1 рулон",
      "correct": false
     },
     {
      "text": "5 рулонов",
      "correct": false
     },
     {
      "text": "10 рулонов",
      "correct": true
     },
     {
      "text": "15 рулонов",
      "correct": false
     },
     {
      "text": "20 рулонов",
      "correct": false
     }
    ],
    "num": 198
   },
   {
    "question": "Площадь помещения",
    "options": [
     {
      "text": "Объем всех помещений",
      "correct": false
     },
     {
      "text": "Суммарная площадь всех этажей",
      "correct": false
     },
     {
      "text": "Объем помещения, включая стены",
      "correct": false
     },
     {
      "text": "Суммарная площадь всех стен",
      "correct": false
     },
     {
      "text": "Площадь поверхности пола помещения",
      "correct": true
     }
    ],
    "num": 199
   },
   {
    "question": "Как вычисляется площадь прямоугольного помещения?",
    "options": [
     {
      "text": "Умножением длины на ширину",
      "correct": true
     },
     {
      "text": "Сложением длины и ширины",
      "correct": false
     },
     {
      "text": "Сложением длины на высоту",
      "correct": false
     },
     {
      "text": "Делением длины на высоту и ширину",
      "correct": false
     },
     {
      "text": "Делением длины на ширину",
      "correct": false
     }
    ],
    "num": 200
   }
  ]
 }
];
