const questions = [
  {
    "id": 1,
    "category": "Basics",
    "question": "Tell me about yourself and your QA experience.",
    "short": "Give a clear summary of your QA background, domains, tools, and testing experience.",
    "answer": "I have about four years of experience in QA, mainly with manual testing and some automation. I worked on web applications in an e-commerce domain. My responsibilities included writing test cases, executing smoke, functional, regression, and API tests, reporting bugs, and working with tools like Jira, TestRail, Postman, DevTools, Selenium, and Android Emulator. I am also improving my automation skills with JavaScript and Playwright.",
    "ru": {
      "question": "Расскажите о себе и вашем опыте в QA.",
      "short": "Дайте понятное резюме: опыт в QA, домен, инструменты и типы тестирования.",
      "answer": "У меня около четырёх лет опыта в QA, в основном в manual testing и немного в automation. Я работал с веб-приложениями в e-commerce домене. В мои обязанности входило написание test cases, выполнение smoke, functional, regression и API testing, создание bug reports и работа с Jira, TestRail, Postman, DevTools, Selenium и Android Emulator. Также я развиваю навыки автоматизации с JavaScript и Playwright."
    }
  },
  {
    "id": 2,
    "category": "Testing Types",
    "question": "What is the difference between smoke testing and regression testing?",
    "short": "Smoke testing checks build stability. Regression testing checks old functionality after changes.",
    "answer": "Smoke testing is a quick check of the main features to confirm that the build is stable enough for further testing. Regression testing verifies that existing functionality still works correctly after new changes, bug fixes, or releases.",
    "ru": {
      "question": "В чём разница между smoke testing и regression testing?",
      "short": "Smoke testing проверяет стабильность билда. Regression testing проверяет старый функционал после изменений.",
      "answer": "Smoke testing — это быстрая проверка основных функций, чтобы понять, достаточно ли стабилен build для дальнейшего тестирования. Regression testing проверяет, что существующий функционал всё ещё работает правильно после новых изменений, bug fixes или релиза."
    }
  },
  {
    "id": 3,
    "category": "Basics",
    "question": "How do you write test cases?",
    "short": "Start from requirements, then add steps, test data, and expected results.",
    "answer": "First, I review the requirements or user story to understand the expected behavior. Then I create clear test cases with a test case ID, title, preconditions, test steps, test data, expected result, and actual result. I try to cover positive, negative, boundary, and edge cases.",
    "ru": {
      "question": "Как вы пишете test cases?",
      "short": "Начните с требований, затем добавьте шаги, test data и expected results.",
      "answer": "Сначала я изучаю требования или user story, чтобы понять expected behavior. Затем создаю понятные test cases с test case ID, title, preconditions, test steps, test data, expected result и actual result. Я стараюсь покрывать positive, negative, boundary и edge cases."
    }
  },
  {
    "id": 4,
    "category": "Basics",
    "question": "What should be included in a good bug report?",
    "short": "A good bug report is clear, reproducible, and includes evidence.",
    "answer": "A good bug report should include a clear title, environment, steps to reproduce, actual result, expected result, severity, priority, screenshots or video, logs if needed, and build/version information. The goal is to help developers reproduce and fix the issue quickly.",
    "ru": {
      "question": "Что должно быть в хорошем bug report?",
      "short": "Хороший bug report должен быть понятным, воспроизводимым и содержать доказательства.",
      "answer": "Хороший bug report должен включать clear title, environment, steps to reproduce, actual result, expected result, severity, priority, screenshots или video, logs при необходимости, а также build/version information. Цель — помочь разработчикам быстро воспроизвести и исправить проблему."
    }
  },
  {
    "id": 5,
    "category": "Basics",
    "question": "What is the difference between severity and priority?",
    "short": "Severity is impact. Priority is urgency.",
    "answer": "Severity describes how serious the defect is from a technical or business impact perspective. Priority describes how soon the defect should be fixed. For example, a typo on the homepage may have low severity but high priority if it affects the company image.",
    "ru": {
      "question": "В чём разница между severity и priority?",
      "short": "Severity — это impact. Priority — это urgency.",
      "answer": "Severity показывает, насколько серьёзный defect с технической или бизнес-точки зрения. Priority показывает, как быстро defect нужно исправить. Например, typo на homepage может иметь low severity, но high priority, если это влияет на имидж компании."
    }
  },
  {
    "id": 6,
    "category": "Basics",
    "question": "What is QA?",
    "short": "QA focuses on preventing defects and improving the process.",
    "answer": "QA stands for Quality Assurance. It is the process of making sure the product meets requirements and quality standards. QA is not only about finding bugs; it also helps improve the development and testing process to prevent defects before release.",
    "ru": {
      "question": "Что такое QA?",
      "short": "QA фокусируется на предотвращении defects и улучшении процесса.",
      "answer": "QA означает Quality Assurance. Это процесс, который помогает убедиться, что продукт соответствует requirements и quality standards. QA — это не только поиск bugs; QA также помогает улучшать development и testing process, чтобы предотвращать defects до релиза."
    }
  },
  {
    "id": 7,
    "category": "Basics",
    "question": "What is the difference between QA and QC?",
    "short": "QA is process-oriented. QC is product-oriented.",
    "answer": "QA is focused on the process used to build a quality product. QC is focused on checking the actual product and finding defects. In simple words, QA helps prevent bugs, and QC helps identify bugs in the product.",
    "ru": {
      "question": "В чём разница между QA и QC?",
      "short": "QA ориентирован на процесс. QC ориентирован на продукт.",
      "answer": "QA фокусируется на процессе создания качественного продукта. QC фокусируется на проверке самого продукта и поиске defects. Простыми словами, QA помогает предотвращать bugs, а QC помогает находить bugs в продукте."
    }
  },
  {
    "id": 8,
    "category": "Basics",
    "question": "What is SDLC?",
    "short": "SDLC is the software development life cycle.",
    "answer": "SDLC stands for Software Development Life Cycle. It describes the stages of software development: requirements, design, development, testing, deployment, and maintenance. QA is involved in many stages, especially requirements review, test planning, testing, and release verification.",
    "ru": {
      "question": "Что такое SDLC?",
      "short": "SDLC — это software development life cycle.",
      "answer": "SDLC означает Software Development Life Cycle. Он описывает этапы разработки ПО: requirements, design, development, testing, deployment и maintenance. QA участвует во многих этапах, особенно в requirements review, test planning, testing и release verification."
    }
  },
  {
    "id": 9,
    "category": "Basics",
    "question": "What is STLC?",
    "short": "STLC is the software testing life cycle.",
    "answer": "STLC stands for Software Testing Life Cycle. It usually includes requirement analysis, test planning, test case design, test environment setup, test execution, defect reporting, retesting, regression testing, and test closure.",
    "ru": {
      "question": "Что такое STLC?",
      "short": "STLC — это software testing life cycle.",
      "answer": "STLC означает Software Testing Life Cycle. Обычно он включает requirement analysis, test planning, test case design, test environment setup, test execution, defect reporting, retesting, regression testing и test closure."
    }
  },
  {
    "id": 10,
    "category": "Basics",
    "question": "What is a test plan?",
    "short": "A test plan describes the scope, approach, resources, schedule, and risks.",
    "answer": "A test plan is a document that describes what will be tested, how it will be tested, who will test it, the timeline, test environment, entry and exit criteria, risks, and deliverables. It helps the team understand the testing strategy.",
    "ru": {
      "question": "Что такое test plan?",
      "short": "Test plan описывает scope, approach, resources, schedule и risks.",
      "answer": "Test plan — это документ, который описывает, что будет тестироваться, как будет тестироваться, кто будет тестировать, timeline, test environment, entry и exit criteria, risks и deliverables. Он помогает команде понять testing strategy."
    }
  },
  {
    "id": 11,
    "category": "Basics",
    "question": "What is the difference between a test scenario and a test case?",
    "short": "A scenario is high-level. A test case is detailed.",
    "answer": "A test scenario is a high-level idea of what to test, such as 'verify checkout flow'. A test case is more detailed and includes specific steps, test data, and expected results. One scenario can have multiple test cases.",
    "ru": {
      "question": "В чём разница между test scenario и test case?",
      "short": "Scenario — high-level. Test case — detailed.",
      "answer": "Test scenario — это высокоуровневая идея того, что нужно протестировать, например 'verify checkout flow'. Test case более детальный: он включает конкретные steps, test data и expected results. Один scenario может иметь несколько test cases."
    }
  },
  {
    "id": 12,
    "category": "Basics",
    "question": "What are acceptance criteria?",
    "short": "Acceptance criteria define when a user story is considered complete.",
    "answer": "Acceptance criteria are clear conditions that a feature must meet to be accepted by the product owner or business. They help QA understand expected behavior and create test cases.",
    "ru": {
      "question": "Что такое acceptance criteria?",
      "short": "Acceptance criteria определяют, когда user story считается завершённой.",
      "answer": "Acceptance criteria — это понятные условия, которым feature должна соответствовать, чтобы product owner или business могли её принять. Они помогают QA понять expected behavior и создать test cases."
    }
  },
  {
    "id": 13,
    "category": "Basics",
    "question": "What is test data?",
    "short": "Test data is the input data used to execute test cases.",
    "answer": "Test data is the information used during testing, such as user accounts, product IDs, payment details, addresses, or API payloads. Good test data should cover valid, invalid, boundary, and edge cases.",
    "ru": {
      "question": "Что такое test data?",
      "short": "Test data — это входные данные, используемые для выполнения test cases.",
      "answer": "Test data — это информация, используемая во время тестирования: user accounts, product IDs, payment details, addresses или API payloads. Хорошие test data должны покрывать valid, invalid, boundary и edge cases."
    }
  },
  {
    "id": 14,
    "category": "Basics",
    "question": "What is a traceability matrix?",
    "short": "It maps requirements to test cases and defects.",
    "answer": "A traceability matrix helps connect requirements with test cases and defects. It shows whether each requirement has test coverage and helps identify gaps in testing.",
    "ru": {
      "question": "Что такое traceability matrix?",
      "short": "Она связывает requirements с test cases и defects.",
      "answer": "Traceability matrix помогает связать requirements с test cases и defects. Она показывает, есть ли test coverage для каждого requirement, и помогает находить gaps в тестировании."
    }
  },
  {
    "id": 15,
    "category": "Testing Types",
    "question": "What is retesting?",
    "short": "Retesting verifies that a specific bug was fixed.",
    "answer": "Retesting means checking a specific defect again after the developer fixes it. The goal is to confirm that the original issue no longer exists. Regression testing is broader and checks that the fix did not break other functionality.",
    "ru": {
      "question": "Что такое retesting?",
      "short": "Retesting проверяет, что конкретный bug был исправлен.",
      "answer": "Retesting означает повторную проверку конкретного defect после того, как developer его исправил. Цель — подтвердить, что original issue больше не существует. Regression testing шире: он проверяет, что fix не сломал другой функционал."
    }
  },
  {
    "id": 16,
    "category": "Testing Types",
    "question": "What is sanity testing?",
    "short": "Sanity testing checks a specific changed area quickly.",
    "answer": "Sanity testing is a narrow and quick test to verify that a specific function or bug fix works as expected. For example, after a checkout fix, I would quickly test the checkout flow before doing deeper testing.",
    "ru": {
      "question": "Что такое sanity testing?",
      "short": "Sanity testing быстро проверяет конкретную изменённую область.",
      "answer": "Sanity testing — это узкая и быстрая проверка, чтобы убедиться, что конкретная функция или bug fix работает как ожидается. Например, после fix в checkout я быстро проверю checkout flow перед более глубоким тестированием."
    }
  },
  {
    "id": 17,
    "category": "Testing Types",
    "question": "What is functional testing?",
    "short": "Functional testing checks whether features work according to requirements.",
    "answer": "Functional testing verifies that the application behaves according to business requirements. For example, login should accept valid credentials, reject invalid credentials, and show the correct error messages.",
    "ru": {
      "question": "Что такое functional testing?",
      "short": "Functional testing проверяет, работают ли features согласно требованиям.",
      "answer": "Functional testing проверяет, что application ведёт себя согласно business requirements. Например, login должен принимать valid credentials, отклонять invalid credentials и показывать правильные error messages."
    }
  },
  {
    "id": 18,
    "category": "Testing Types",
    "question": "What is non-functional testing?",
    "short": "It checks quality attributes like performance, security, usability, and compatibility.",
    "answer": "Non-functional testing checks how the system works rather than what it does. Examples include performance testing, security testing, usability testing, accessibility testing, compatibility testing, and reliability testing.",
    "ru": {
      "question": "Что такое non-functional testing?",
      "short": "Он проверяет quality attributes: performance, security, usability и compatibility.",
      "answer": "Non-functional testing проверяет, как система работает, а не что она делает. Примеры: performance testing, security testing, usability testing, accessibility testing, compatibility testing и reliability testing."
    }
  },
  {
    "id": 19,
    "category": "Testing Types",
    "question": "What is exploratory testing?",
    "short": "Exploratory testing means learning, designing, and executing tests at the same time.",
    "answer": "Exploratory testing is when QA explores the application without strict predefined test cases. I use my experience, requirements, and user behavior to find unexpected issues. It is useful when requirements are incomplete or when testing a new feature quickly.",
    "ru": {
      "question": "Что такое exploratory testing?",
      "short": "Exploratory testing означает learning, designing и executing tests одновременно.",
      "answer": "Exploratory testing — это когда QA исследует приложение без строгих заранее написанных test cases. Я использую опыт, requirements и user behavior, чтобы найти unexpected issues. Это полезно, когда requirements неполные или нужно быстро протестировать новую feature."
    }
  },
  {
    "id": 20,
    "category": "Testing Types",
    "question": "What is boundary value analysis?",
    "short": "It tests values at the edges of valid and invalid ranges.",
    "answer": "Boundary value analysis is a test design technique where we test minimum, maximum, just below minimum, and just above maximum values. For example, if a password must be 8 to 20 characters, I would test 7, 8, 20, and 21 characters.",
    "ru": {
      "question": "Что такое boundary value analysis?",
      "short": "Он тестирует значения на границах valid и invalid ranges.",
      "answer": "Boundary value analysis — это test design technique, где мы проверяем minimum, maximum, just below minimum и just above maximum values. Например, если password должен быть от 8 до 20 characters, я проверю 7, 8, 20 и 21 characters."
    }
  },
  {
    "id": 21,
    "category": "Testing Types",
    "question": "What is equivalence partitioning?",
    "short": "It divides input data into valid and invalid groups.",
    "answer": "Equivalence partitioning is a technique where we divide test data into groups that should behave the same way. Then we select one or a few representative values from each group to reduce the number of tests while keeping good coverage.",
    "ru": {
      "question": "Что такое equivalence partitioning?",
      "short": "Он делит input data на valid и invalid groups.",
      "answer": "Equivalence partitioning — это техника, где мы делим test data на группы, которые должны вести себя одинаково. Затем выбираем одно или несколько representative values из каждой группы, чтобы уменьшить количество tests, сохранив хорошее coverage."
    }
  },
  {
    "id": 22,
    "category": "Testing Types",
    "question": "What is integration testing?",
    "short": "Integration testing checks how modules or systems work together.",
    "answer": "Integration testing verifies that different parts of the system communicate correctly. For example, in e-commerce, I would test how the checkout service works with payment, inventory, tax calculation, and shipping services.",
    "ru": {
      "question": "Что такое integration testing?",
      "short": "Integration testing проверяет, как modules или systems работают вместе.",
      "answer": "Integration testing проверяет, что разные части системы правильно взаимодействуют. Например, в e-commerce я бы проверил, как checkout service работает с payment, inventory, tax calculation и shipping services."
    }
  },
  {
    "id": 23,
    "category": "Testing Types",
    "question": "What is system testing?",
    "short": "System testing checks the full application as a complete system.",
    "answer": "System testing validates the complete integrated application from end to end. It checks whether the system meets requirements in an environment close to production.",
    "ru": {
      "question": "Что такое system testing?",
      "short": "System testing проверяет всё приложение как complete system.",
      "answer": "System testing валидирует полностью интегрированное приложение end to end. Он проверяет, соответствует ли система requirements в окружении, близком к production."
    }
  },
  {
    "id": 24,
    "category": "Testing Types",
    "question": "What is UAT?",
    "short": "UAT confirms that the product meets business needs.",
    "answer": "UAT stands for User Acceptance Testing. It is usually performed by business users or product owners to confirm that the feature works for real business scenarios before release.",
    "ru": {
      "question": "Что такое UAT?",
      "short": "UAT подтверждает, что продукт соответствует business needs.",
      "answer": "UAT означает User Acceptance Testing. Обычно его выполняют business users или product owners, чтобы подтвердить, что feature работает для реальных business scenarios перед release."
    }
  },
  {
    "id": 25,
    "category": "Testing Types",
    "question": "What is end-to-end testing?",
    "short": "End-to-end testing checks a full user flow from start to finish.",
    "answer": "End-to-end testing verifies a complete business workflow. For example, in an e-commerce app, an end-to-end test could include login, searching for a product, adding it to cart, checkout, payment, and order confirmation.",
    "ru": {
      "question": "Что такое end-to-end testing?",
      "short": "End-to-end testing проверяет полный user flow от начала до конца.",
      "answer": "End-to-end testing проверяет полный business workflow. Например, в e-commerce app end-to-end test может включать login, поиск продукта, добавление в cart, checkout, payment и order confirmation."
    }
  },
  {
    "id": 26,
    "category": "Testing Types",
    "question": "What is positive and negative testing?",
    "short": "Positive testing uses valid data. Negative testing uses invalid data.",
    "answer": "Positive testing checks that the system works correctly with valid inputs. Negative testing checks how the system handles invalid inputs, missing data, wrong formats, or unauthorized actions.",
    "ru": {
      "question": "Что такое positive и negative testing?",
      "short": "Positive testing использует valid data. Negative testing использует invalid data.",
      "answer": "Positive testing проверяет, что система работает правильно с valid inputs. Negative testing проверяет, как система обрабатывает invalid inputs, missing data, wrong formats или unauthorized actions."
    }
  },
  {
    "id": 27,
    "category": "Testing Types",
    "question": "What is risk-based testing?",
    "short": "It prioritizes testing based on business and technical risk.",
    "answer": "Risk-based testing means focusing first on the areas with the highest impact and highest probability of failure. For example, payment, login, checkout, and user data are usually high-risk areas because bugs there can strongly affect users and business.",
    "ru": {
      "question": "Что такое risk-based testing?",
      "short": "Он расставляет приоритеты на основе business и technical risk.",
      "answer": "Risk-based testing означает, что сначала мы фокусируемся на областях с самым высоким impact и высокой вероятностью failure. Например, payment, login, checkout и user data обычно high-risk areas, потому что bugs там сильно влияют на users и business."
    }
  },
  {
    "id": 28,
    "category": "Agile/Jira",
    "question": "What is Agile?",
    "short": "Agile is an iterative approach to software development.",
    "answer": "Agile is a development approach where the team builds software in small iterations, gets feedback, and improves continuously. QA works closely with developers, product owners, and designers throughout the sprint.",
    "ru": {
      "question": "Что такое Agile?",
      "short": "Agile — это iterative approach к software development.",
      "answer": "Agile — это подход к разработке, при котором команда создаёт software небольшими итерациями, получает feedback и постоянно улучшает продукт. QA тесно работает с developers, product owners и designers в течение sprint."
    }
  },
  {
    "id": 29,
    "category": "Agile/Jira",
    "question": "What is the difference between Agile and Waterfall?",
    "short": "Agile is iterative. Waterfall is sequential.",
    "answer": "In Waterfall, the project moves step by step from requirements to design, development, testing, and release. In Agile, work is divided into short iterations, and testing happens continuously during the sprint. Agile allows faster feedback and changes.",
    "ru": {
      "question": "В чём разница между Agile и Waterfall?",
      "short": "Agile — iterative. Waterfall — sequential.",
      "answer": "В Waterfall проект движется по шагам: requirements, design, development, testing и release. В Agile работа делится на короткие iterations, и testing происходит continuously во время sprint. Agile позволяет быстрее получать feedback и вносить changes."
    }
  },
  {
    "id": 30,
    "category": "Agile/Jira",
    "question": "What are Scrum ceremonies?",
    "short": "Planning, daily standup, review, and retrospective.",
    "answer": "Common Scrum ceremonies are sprint planning, daily standup, sprint review, and sprint retrospective. QA participates by clarifying requirements, discussing testing progress, raising blockers, and giving feedback about quality.",
    "ru": {
      "question": "Что такое Scrum ceremonies?",
      "short": "Planning, daily standup, review и retrospective.",
      "answer": "Common Scrum ceremonies — это sprint planning, daily standup, sprint review и sprint retrospective. QA участвует, уточняя requirements, обсуждая testing progress, поднимая blockers и давая feedback по quality."
    }
  },
  {
    "id": 31,
    "category": "Agile/Jira",
    "question": "What do you say in a daily standup as a QA?",
    "short": "Share what you tested, what you will test, and blockers.",
    "answer": "I usually say what I tested yesterday, what I plan to test today, and whether I have any blockers. For example: Yesterday I completed regression for checkout. Today I will test payment error handling. I am blocked by missing test data for one scenario.",
    "ru": {
      "question": "Что вы говорите на daily standup как QA?",
      "short": "Расскажите, что тестировали, что будете тестировать и есть ли blockers.",
      "answer": "Обычно я говорю, что тестировал вчера, что планирую тестировать сегодня и есть ли blockers. Например: Yesterday I completed regression for checkout. Today I will test payment error handling. I am blocked by missing test data for one scenario."
    }
  },
  {
    "id": 32,
    "category": "Agile/Jira",
    "question": "How do you test a user story?",
    "short": "Review acceptance criteria, ask questions, design tests, execute, report bugs, and retest.",
    "answer": "First, I read the user story and acceptance criteria. If something is unclear, I ask the product owner or developer. Then I create test scenarios and test cases, prepare test data, execute tests, report defects, retest fixes, and perform regression testing if needed.",
    "ru": {
      "question": "Как вы тестируете user story?",
      "short": "Review acceptance criteria, ask questions, design tests, execute, report bugs и retest.",
      "answer": "Сначала я читаю user story и acceptance criteria. Если что-то unclear, я задаю вопросы product owner или developer. Затем создаю test scenarios и test cases, подготавливаю test data, выполняю tests, создаю defects, retest fixes и при необходимости выполняю regression testing."
    }
  },
  {
    "id": 33,
    "category": "Agile/Jira",
    "question": "What is Definition of Done?",
    "short": "DoD defines when work is truly complete.",
    "answer": "Definition of Done is a shared checklist that shows when a story or task can be considered complete. It may include completed development, code review, passing tests, no critical bugs, updated documentation, and QA approval.",
    "ru": {
      "question": "Что такое Definition of Done?",
      "short": "DoD определяет, когда работа действительно complete.",
      "answer": "Definition of Done — это общий checklist, который показывает, когда story или task можно считать completed. Он может включать completed development, code review, passing tests, отсутствие critical bugs, updated documentation и QA approval."
    }
  },
  {
    "id": 34,
    "category": "Agile/Jira",
    "question": "What is Definition of Ready?",
    "short": "DoR defines when a story is ready to start.",
    "answer": "Definition of Ready means a user story has enough information for the team to start work. It usually includes clear requirements, acceptance criteria, designs if needed, dependencies, and testable conditions.",
    "ru": {
      "question": "Что такое Definition of Ready?",
      "short": "DoR определяет, когда story готова к началу работы.",
      "answer": "Definition of Ready означает, что user story содержит достаточно информации, чтобы команда могла начать работу. Обычно это clear requirements, acceptance criteria, designs при необходимости, dependencies и testable conditions."
    }
  },
  {
    "id": 35,
    "category": "Agile/Jira",
    "question": "What is a bug life cycle?",
    "short": "New, assigned, fixed, retest, verified, closed, or reopened.",
    "answer": "A typical bug life cycle starts with New or Open, then Assigned, In Progress, Fixed, Ready for Retest, Verified, and Closed. If the issue still exists after retesting, QA can Reopen the bug.",
    "ru": {
      "question": "Что такое bug life cycle?",
      "short": "New, assigned, fixed, retest, verified, closed или reopened.",
      "answer": "Typical bug life cycle начинается с New или Open, затем Assigned, In Progress, Fixed, Ready for Retest, Verified и Closed. Если issue всё ещё существует после retesting, QA может Reopen the bug."
    }
  },
  {
    "id": 36,
    "category": "Agile/Jira",
    "question": "How do you use Jira as a QA?",
    "short": "Use Jira to track stories, bugs, status, comments, attachments, and releases.",
    "answer": "I use Jira to view user stories, check acceptance criteria, create and track bugs, add screenshots or videos, communicate with developers, update ticket status, and follow sprint progress. I also link bugs to related stories when needed.",
    "ru": {
      "question": "Как вы используете Jira как QA?",
      "short": "Используйте Jira для stories, bugs, status, comments, attachments и releases.",
      "answer": "Я использую Jira, чтобы просматривать user stories, проверять acceptance criteria, создавать и отслеживать bugs, добавлять screenshots или videos, общаться с developers, обновлять ticket status и следить за sprint progress. При необходимости я также связываю bugs с related stories."
    }
  },
  {
    "id": 37,
    "category": "API",
    "question": "What do you check during API testing?",
    "short": "Status codes, response body, schema, headers, errors, auth, and response time.",
    "answer": "During API testing, I check HTTP status codes, response body, response schema, headers, authentication, authorization, error handling, response time, and data consistency with the database or UI. I also test positive and negative scenarios using tools like Postman.",
    "ru": {
      "question": "Что вы проверяете во время API testing?",
      "short": "Status codes, response body, schema, headers, errors, auth и response time.",
      "answer": "Во время API testing я проверяю HTTP status codes, response body, response schema, headers, authentication, authorization, error handling, response time и data consistency с database или UI. Также я тестирую positive и negative scenarios с помощью tools like Postman."
    }
  },
  {
    "id": 38,
    "category": "API",
    "question": "What is the difference between 200, 201, 400, 401, 403, 404, and 500?",
    "short": "These are common HTTP status codes used in API testing.",
    "answer": "200 means OK. 201 means Created. 400 means Bad Request. 401 means Unauthorized, usually missing or invalid authentication. 403 means Forbidden, where the user is authenticated but has no permission. 404 means Not Found. 500 means Internal Server Error.",
    "ru": {
      "question": "В чём разница между 200, 201, 400, 401, 403, 404 и 500?",
      "short": "Это common HTTP status codes, используемые в API testing.",
      "answer": "200 означает OK. 201 означает Created. 400 означает Bad Request. 401 означает Unauthorized, обычно missing или invalid authentication. 403 означает Forbidden: user authenticated, но не имеет permission. 404 означает Not Found. 500 означает Internal Server Error."
    }
  },
  {
    "id": 39,
    "category": "API",
    "question": "What is the difference between GET, POST, PUT, PATCH, and DELETE?",
    "short": "They are HTTP methods used for reading, creating, updating, and deleting data.",
    "answer": "GET retrieves data. POST creates new data. PUT usually replaces an entire resource. PATCH updates part of a resource. DELETE removes a resource. In API testing, I verify that each method works correctly and handles invalid requests properly.",
    "ru": {
      "question": "В чём разница между GET, POST, PUT, PATCH и DELETE?",
      "short": "Это HTTP methods для reading, creating, updating и deleting data.",
      "answer": "GET получает data. POST создаёт new data. PUT обычно заменяет entire resource. PATCH обновляет часть resource. DELETE удаляет resource. В API testing я проверяю, что каждый method работает правильно и корректно обрабатывает invalid requests."
    }
  },
  {
    "id": 40,
    "category": "API",
    "question": "What is the difference between authentication and authorization?",
    "short": "Authentication checks who you are. Authorization checks what you can access.",
    "answer": "Authentication verifies the identity of a user, for example by login, token, or password. Authorization verifies what the authenticated user is allowed to do, such as view, create, edit, or delete specific data.",
    "ru": {
      "question": "В чём разница между authentication и authorization?",
      "short": "Authentication проверяет, кто вы. Authorization проверяет, к чему у вас есть access.",
      "answer": "Authentication подтверждает identity пользователя, например через login, token или password. Authorization проверяет, что authenticated user может делать: view, create, edit или delete specific data."
    }
  },
  {
    "id": 41,
    "category": "API",
    "question": "What are headers in API testing?",
    "short": "Headers pass metadata such as content type, tokens, and accepted response format.",
    "answer": "Headers provide additional information about the request or response. Common headers include Content-Type, Authorization, Accept, and Cookie. For example, Authorization may contain a bearer token, and Content-Type may be application/json.",
    "ru": {
      "question": "Что такое headers в API testing?",
      "short": "Headers передают metadata: content type, tokens и accepted response format.",
      "answer": "Headers дают дополнительную информацию о request или response. Common headers: Content-Type, Authorization, Accept и Cookie. Например, Authorization может содержать bearer token, а Content-Type может быть application/json."
    }
  },
  {
    "id": 42,
    "category": "API",
    "question": "What is JSON schema validation?",
    "short": "It verifies that the response structure and data types are correct.",
    "answer": "JSON schema validation checks whether an API response follows the expected structure. It can validate required fields, data types, nested objects, arrays, and formats. This helps catch contract issues between backend and frontend.",
    "ru": {
      "question": "Что такое JSON schema validation?",
      "short": "Она проверяет, что response structure и data types правильные.",
      "answer": "JSON schema validation проверяет, соответствует ли API response ожидаемой структуре. Она может валидировать required fields, data types, nested objects, arrays и formats. Это помогает находить contract issues между backend и frontend."
    }
  },
  {
    "id": 43,
    "category": "API",
    "question": "How do you test API negative scenarios?",
    "short": "Send invalid data, missing fields, invalid tokens, wrong methods, and unauthorized requests.",
    "answer": "For negative API testing, I check missing required fields, invalid data formats, expired or missing tokens, invalid IDs, unsupported methods, duplicate data, and permission issues. I also verify that error messages and status codes are correct.",
    "ru": {
      "question": "Как вы тестируете API negative scenarios?",
      "short": "Отправляйте invalid data, missing fields, invalid tokens, wrong methods и unauthorized requests.",
      "answer": "Для negative API testing я проверяю missing required fields, invalid data formats, expired или missing tokens, invalid IDs, unsupported methods, duplicate data и permission issues. Также я проверяю, что error messages и status codes корректные."
    }
  },
  {
    "id": 44,
    "category": "API",
    "question": "What is an environment in Postman?",
    "short": "An environment stores variables like base URL, tokens, and test data.",
    "answer": "A Postman environment stores variables used in requests, such as baseUrl, authToken, userId, or orderId. It helps run the same collection against dev, staging, or production environments without changing every request manually.",
    "ru": {
      "question": "Что такое environment в Postman?",
      "short": "Environment хранит variables: base URL, tokens и test data.",
      "answer": "Postman environment хранит variables, используемые в requests: baseUrl, authToken, userId или orderId. Это помогает запускать одну и ту же collection в dev, staging или production environments без ручного изменения каждого request."
    }
  },
  {
    "id": 45,
    "category": "API",
    "question": "What is the difference between REST and SOAP?",
    "short": "REST is simpler and commonly uses JSON. SOAP is protocol-based and usually uses XML.",
    "answer": "REST is an architectural style that commonly uses HTTP methods and JSON. SOAP is a protocol with strict standards and usually XML. REST is more common in modern web and mobile applications, while SOAP is often used in older enterprise systems.",
    "ru": {
      "question": "В чём разница между REST и SOAP?",
      "short": "REST проще и часто использует JSON. SOAP основан на protocol и обычно использует XML.",
      "answer": "REST — это architectural style, который часто использует HTTP methods и JSON. SOAP — это protocol со строгими standards и обычно XML. REST более распространён в современных web и mobile applications, а SOAP часто используется в older enterprise systems."
    }
  },
  {
    "id": 46,
    "category": "API",
    "question": "What is idempotency in API testing?",
    "short": "Repeated same requests should produce the same result for some methods.",
    "answer": "Idempotency means that making the same request multiple times has the same effect as making it once. GET, PUT, and DELETE are usually expected to be idempotent. POST is usually not idempotent because it may create a new resource each time.",
    "ru": {
      "question": "Что такое idempotency в API testing?",
      "short": "Повторные одинаковые requests должны давать тот же результат для некоторых methods.",
      "answer": "Idempotency означает, что выполнение одного и того же request несколько раз имеет такой же эффект, как выполнение один раз. GET, PUT и DELETE обычно expected to be idempotent. POST обычно not idempotent, потому что он может создавать new resource каждый раз."
    }
  },
  {
    "id": 47,
    "category": "SQL/Database",
    "question": "Why does QA need SQL?",
    "short": "SQL helps validate backend data and investigate issues.",
    "answer": "QA uses SQL to verify that data is saved, updated, and displayed correctly. For example, after placing an order, I can check the database to confirm the order status, user ID, payment status, and shipping information.",
    "ru": {
      "question": "Зачем QA нужен SQL?",
      "short": "SQL помогает проверять backend data и расследовать issues.",
      "answer": "QA использует SQL, чтобы проверить, что data правильно сохраняется, обновляется и отображается. Например, после placing an order я могу проверить database и подтвердить order status, user ID, payment status и shipping information."
    }
  },
  {
    "id": 48,
    "category": "SQL/Database",
    "question": "Write a basic SQL query to get all users with active status.",
    "short": "Use SELECT with WHERE.",
    "answer": "Example:\nSELECT * FROM users WHERE status = 'active';\n\nThis query returns all rows from the users table where the status column equals active.",
    "ru": {
      "question": "Напишите простой SQL query, чтобы получить всех users со status active.",
      "short": "Используйте SELECT with WHERE.",
      "answer": "Example:\nSELECT * FROM users WHERE status = 'active';\n\nЭтот query возвращает все rows из таблицы users, где column status равен active."
    }
  },
  {
    "id": 49,
    "category": "SQL/Database",
    "question": "What is the difference between INNER JOIN and LEFT JOIN?",
    "short": "INNER JOIN returns matching rows. LEFT JOIN returns all left rows plus matching right rows.",
    "answer": "INNER JOIN returns only rows that have matching values in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table. If there is no match, the right table columns will be NULL.",
    "ru": {
      "question": "В чём разница между INNER JOIN и LEFT JOIN?",
      "short": "INNER JOIN возвращает matching rows. LEFT JOIN возвращает all left rows plus matching right rows.",
      "answer": "INNER JOIN возвращает только rows, у которых есть matching values в обеих tables. LEFT JOIN возвращает все rows из left table и matching rows из right table. Если match нет, columns из right table будут NULL."
    }
  },
  {
    "id": 50,
    "category": "SQL/Database",
    "question": "What is CRUD?",
    "short": "Create, Read, Update, Delete.",
    "answer": "CRUD stands for Create, Read, Update, and Delete. These are the basic operations for data. In testing, I verify that users can create records, view them, update them, and delete them correctly.",
    "ru": {
      "question": "Что такое CRUD?",
      "short": "Create, Read, Update, Delete.",
      "answer": "CRUD означает Create, Read, Update и Delete. Это basic operations для data. В testing я проверяю, что users могут create records, view them, update them и delete them correctly."
    }
  },
  {
    "id": 51,
    "category": "SQL/Database",
    "question": "How would you validate data consistency between UI and database?",
    "short": "Perform an action in UI, then verify saved data in DB and API if needed.",
    "answer": "I would perform the action in the UI, for example updating a profile. Then I would check the database to verify that the correct values were saved. I would also verify that the UI displays the updated values and, if needed, check the API response.",
    "ru": {
      "question": "Как вы проверите data consistency между UI и database?",
      "short": "Выполните action в UI, затем проверьте saved data в DB и API при необходимости.",
      "answer": "Я бы выполнил action в UI, например updating a profile. Затем проверил бы database, чтобы убедиться, что correct values были сохранены. Также я бы проверил, что UI показывает updated values, и при необходимости проверил API response."
    }
  },
  {
    "id": 52,
    "category": "Automation",
    "question": "What is automation testing?",
    "short": "Automation uses scripts and tools to run repeatable tests faster.",
    "answer": "Automation testing means using code and tools to execute test cases automatically. It is useful for repetitive tests like regression, smoke tests, and API checks. Automation does not replace manual testing completely, but it helps save time and improve coverage.",
    "ru": {
      "question": "Что такое automation testing?",
      "short": "Automation использует scripts и tools, чтобы запускать repeatable tests быстрее.",
      "answer": "Automation testing означает использование code и tools для автоматического выполнения test cases. Это полезно для repetitive tests, таких как regression, smoke tests и API checks. Automation не заменяет manual testing полностью, но помогает экономить время и улучшать coverage."
    }
  },
  {
    "id": 53,
    "category": "Automation",
    "question": "Why would you use Playwright?",
    "short": "Playwright is useful for fast end-to-end web testing across browsers.",
    "answer": "I would use Playwright because it supports modern end-to-end testing, works with multiple browsers, has auto-waiting, supports screenshots and traces, and is good for reliable web automation. It can be used with JavaScript or TypeScript.",
    "ru": {
      "question": "Почему вы бы использовали Playwright?",
      "short": "Playwright полезен для fast end-to-end web testing across browsers.",
      "answer": "Я бы использовал Playwright, потому что он поддерживает modern end-to-end testing, работает с multiple browsers, имеет auto-waiting, поддерживает screenshots и traces, и хорошо подходит для reliable web automation. Его можно использовать с JavaScript или TypeScript."
    }
  },
  {
    "id": 54,
    "category": "Automation",
    "question": "What tests are good candidates for automation?",
    "short": "Stable, repeatable, high-value tests are good candidates.",
    "answer": "Good candidates for automation are smoke tests, regression tests, critical user flows, API checks, and repetitive tests that run often. For example, login, checkout, search, and order creation can be good automation candidates if the feature is stable.",
    "ru": {
      "question": "Какие tests хорошие candidates for automation?",
      "short": "Stable, repeatable, high-value tests — хорошие candidates.",
      "answer": "Хорошие candidates for automation — это smoke tests, regression tests, critical user flows, API checks и repetitive tests, которые часто запускаются. Например, login, checkout, search и order creation могут быть хорошими candidates, если feature stable."
    }
  },
  {
    "id": 55,
    "category": "Automation",
    "question": "What should not be automated?",
    "short": "Unstable, one-time, highly visual, or unclear tests may not be good for automation.",
    "answer": "I would avoid automating features that change frequently, tests with unclear expected results, one-time tests, or tests that require a lot of human judgment. Manual testing is better for exploratory testing, usability, and early unstable features.",
    "ru": {
      "question": "Что не стоит автоматизировать?",
      "short": "Unstable, one-time, highly visual или unclear tests могут быть плохими для automation.",
      "answer": "Я бы не автоматизировал features, которые часто меняются, tests с unclear expected results, one-time tests или tests, где нужно много human judgment. Manual testing лучше подходит для exploratory testing, usability и ранних unstable features."
    }
  },
  {
    "id": 56,
    "category": "Automation",
    "question": "What is a locator in automation?",
    "short": "A locator finds an element on the page.",
    "answer": "A locator is a way to find an element in the application, such as a button, input, or link. Good locators should be stable and readable. In Playwright, I prefer role-based locators or test IDs when available.",
    "ru": {
      "question": "Что такое locator в automation?",
      "short": "Locator находит element on the page.",
      "answer": "Locator — это способ найти element в application, например button, input или link. Хорошие locators должны быть stable и readable. В Playwright я предпочитаю role-based locators или test IDs, когда они доступны."
    }
  },
  {
    "id": 57,
    "category": "Automation",
    "question": "What is an assertion?",
    "short": "An assertion verifies that the actual result matches the expected result.",
    "answer": "An assertion is a check in an automated test. For example, after clicking Login, I can assert that the dashboard is visible or that the page title is correct. Assertions make the test pass or fail based on expected behavior.",
    "ru": {
      "question": "Что такое assertion?",
      "short": "Assertion проверяет, что actual result совпадает с expected result.",
      "answer": "Assertion — это проверка в automated test. Например, после clicking Login я могу assert, что dashboard visible или page title correct. Assertions делают test passed или failed на основе expected behavior."
    }
  },
  {
    "id": 58,
    "category": "Automation",
    "question": "What is auto-waiting in Playwright?",
    "short": "Playwright waits automatically for elements to be ready before actions.",
    "answer": "Auto-waiting means Playwright waits for elements to be visible, enabled, and stable before performing actions like click or fill. This helps reduce flaky tests and avoids many manual waits.",
    "ru": {
      "question": "Что такое auto-waiting в Playwright?",
      "short": "Playwright автоматически ждёт, пока elements будут ready перед actions.",
      "answer": "Auto-waiting означает, что Playwright ждёт, пока elements станут visible, enabled и stable перед действиями вроде click или fill. Это помогает уменьшить flaky tests и избежать многих manual waits."
    }
  },
  {
    "id": 59,
    "category": "Automation",
    "question": "What is Page Object Model?",
    "short": "POM organizes selectors and page actions into reusable classes or files.",
    "answer": "Page Object Model is a design pattern where each page or component has its own file or class with locators and methods. It makes automated tests cleaner, reusable, and easier to maintain.",
    "ru": {
      "question": "Что такое Page Object Model?",
      "short": "POM организует selectors и page actions в reusable classes или files.",
      "answer": "Page Object Model — это design pattern, где каждая page или component имеет свой file или class с locators и methods. Он делает automated tests cleaner, reusable и easier to maintain."
    }
  },
  {
    "id": 60,
    "category": "Automation",
    "question": "What is a flaky test?",
    "short": "A flaky test sometimes passes and sometimes fails without code changes.",
    "answer": "A flaky test is unreliable because it passes and fails inconsistently. Common causes are timing issues, unstable locators, test data problems, environment issues, network delays, or tests depending on each other.",
    "ru": {
      "question": "Что такое flaky test?",
      "short": "Flaky test иногда проходит, а иногда падает без changes in code.",
      "answer": "Flaky test ненадёжен, потому что он passes and fails inconsistently. Common causes: timing issues, unstable locators, test data problems, environment issues, network delays или tests depending on each other."
    }
  },
  {
    "id": 61,
    "category": "Automation",
    "question": "What is CI/CD?",
    "short": "CI/CD automates build, test, and deployment workflows.",
    "answer": "CI/CD stands for Continuous Integration and Continuous Delivery or Deployment. In QA, automated tests can run in a pipeline after code changes. This helps the team catch defects earlier before release.",
    "ru": {
      "question": "Что такое CI/CD?",
      "short": "CI/CD автоматизирует build, test и deployment workflows.",
      "answer": "CI/CD означает Continuous Integration и Continuous Delivery или Deployment. В QA automated tests могут запускаться в pipeline после code changes. Это помогает команде находить defects раньше, до release."
    }
  },
  {
    "id": 62,
    "category": "Automation",
    "question": "What is the difference between Selenium and Playwright?",
    "short": "Both automate browsers; Playwright has modern features like auto-waiting, tracing, and easier multi-browser support.",
    "answer": "Selenium is a mature browser automation tool used for many years. Playwright is newer and includes built-in auto-waiting, browser contexts, tracing, screenshots, video, and strong support for modern web apps. Both can be used for end-to-end testing.",
    "ru": {
      "question": "В чём разница между Selenium и Playwright?",
      "short": "Оба автоматизируют browsers; Playwright имеет modern features: auto-waiting, tracing и easier multi-browser support.",
      "answer": "Selenium — mature browser automation tool, который используется много лет. Playwright newer и включает built-in auto-waiting, browser contexts, tracing, screenshots, video и сильную поддержку modern web apps. Оба можно использовать для end-to-end testing."
    }
  },
  {
    "id": 63,
    "category": "Mobile",
    "question": "What is mobile testing?",
    "short": "Mobile testing checks apps on mobile devices, OS versions, screens, and networks.",
    "answer": "Mobile testing verifies that an application works correctly on mobile devices. QA checks functionality, UI, gestures, screen sizes, OS versions, installation, updates, permissions, performance, interruptions, and network changes.",
    "ru": {
      "question": "Что такое mobile testing?",
      "short": "Mobile testing проверяет apps на mobile devices, OS versions, screens и networks.",
      "answer": "Mobile testing проверяет, что application работает правильно на mobile devices. QA проверяет functionality, UI, gestures, screen sizes, OS versions, installation, updates, permissions, performance, interruptions и network changes."
    }
  },
  {
    "id": 64,
    "category": "Mobile",
    "question": "What is the difference between emulator, simulator, and real device testing?",
    "short": "Emulators/simulators are useful, but real devices are more accurate.",
    "answer": "An emulator or simulator is useful for quick testing on different devices and OS versions. Real device testing is more accurate because it includes real hardware, camera, GPS, battery, performance, network behavior, and device-specific issues.",
    "ru": {
      "question": "В чём разница между emulator, simulator и real device testing?",
      "short": "Emulators/simulators полезны, но real devices дают более точную проверку.",
      "answer": "Emulator или simulator полезны для быстрой проверки на разных devices и OS versions. Real device testing более точный, потому что включает real hardware, camera, GPS, battery, performance, network behavior и device-specific issues."
    }
  },
  {
    "id": 65,
    "category": "Mobile",
    "question": "What mobile interruptions should QA test?",
    "short": "Calls, notifications, low battery, rotation, background/foreground, and network loss.",
    "answer": "I would test interruptions like incoming calls, push notifications, app background and foreground, screen rotation, low battery, network loss, switching Wi-Fi to cellular, and app resume behavior.",
    "ru": {
      "question": "Какие mobile interruptions должен тестировать QA?",
      "short": "Calls, notifications, low battery, rotation, background/foreground и network loss.",
      "answer": "Я бы тестировал interruptions: incoming calls, push notifications, app background и foreground, screen rotation, low battery, network loss, switching Wi-Fi to cellular и app resume behavior."
    }
  },
  {
    "id": 66,
    "category": "Mobile",
    "question": "What is ADB used for in mobile testing?",
    "short": "ADB helps communicate with Android devices and collect logs.",
    "answer": "ADB stands for Android Debug Bridge. QA can use it to install apps, collect logs with logcat, check connected devices, clear app data, take screenshots, and investigate mobile issues.",
    "ru": {
      "question": "Для чего используется ADB в mobile testing?",
      "short": "ADB помогает общаться с Android devices и собирать logs.",
      "answer": "ADB означает Android Debug Bridge. QA может использовать его для install apps, collect logs with logcat, check connected devices, clear app data, take screenshots и investigation mobile issues."
    }
  },
  {
    "id": 67,
    "category": "Behavioral",
    "question": "How do you handle unclear requirements?",
    "short": "Ask questions early and document assumptions.",
    "answer": "If requirements are unclear, I ask clarifying questions to the product owner, business analyst, or developer. I also document assumptions and confirm expected behavior before testing. This helps prevent misunderstandings and reduces rework.",
    "ru": {
      "question": "Как вы работаете с unclear requirements?",
      "short": "Задавайте вопросы заранее и document assumptions.",
      "answer": "Если requirements unclear, я задаю clarifying questions product owner, business analyst или developer. Также я document assumptions и подтверждаю expected behavior перед testing. Это помогает избежать misunderstandings и уменьшить rework."
    }
  },
  {
    "id": 68,
    "category": "Behavioral",
    "question": "How do you communicate with developers about a bug?",
    "short": "Be clear, respectful, and provide evidence.",
    "answer": "I communicate bugs clearly and professionally. I provide steps to reproduce, expected and actual results, environment, screenshots or videos, and logs if needed. If a developer cannot reproduce the issue, I help them investigate and verify test data or environment.",
    "ru": {
      "question": "Как вы общаетесь с developers по поводу bug?",
      "short": "Будьте clear, respectful и provide evidence.",
      "answer": "Я сообщаю о bugs ясно и профессионально. Я предоставляю steps to reproduce, expected и actual results, environment, screenshots или videos и logs при необходимости. Если developer не может reproduce issue, я помогаю investigate и verify test data или environment."
    }
  },
  {
    "id": 69,
    "category": "Behavioral",
    "question": "What would you do if you find a critical bug right before release?",
    "short": "Report it immediately, explain impact, and help the team decide.",
    "answer": "I would report the bug immediately with clear steps, evidence, severity, and business impact. I would notify the QA lead, developer, and product owner. Then I would help retest the fix and perform focused regression testing around the affected area.",
    "ru": {
      "question": "Что вы сделаете, если найдёте critical bug прямо перед release?",
      "short": "Сразу report it, explain impact и help the team decide.",
      "answer": "Я бы immediately reported the bug с clear steps, evidence, severity и business impact. Я бы notified QA lead, developer и product owner. Затем помог бы retest the fix и выполнить focused regression testing around affected area."
    }
  },
  {
    "id": 70,
    "category": "Behavioral",
    "question": "How do you prioritize your testing when time is limited?",
    "short": "Focus on high-risk and high-impact areas first.",
    "answer": "When time is limited, I prioritize critical business flows, recent changes, high-risk areas, and features used by many users. I also communicate what was tested, what was not tested, and any remaining risks.",
    "ru": {
      "question": "Как вы prioritise testing, когда time is limited?",
      "short": "Сначала focus on high-risk и high-impact areas.",
      "answer": "Когда time is limited, я prioritise critical business flows, recent changes, high-risk areas и features, которыми пользуется много users. Также я communicate, что было tested, что was not tested и какие risks остаются."
    }
  },
  {
    "id": 71,
    "category": "Behavioral",
    "question": "Tell me about a challenging bug you found.",
    "short": "Use a short STAR-style answer: situation, task, action, result.",
    "answer": "In one project, I found a checkout issue that happened only with a specific payment method and discount combination. I reproduced it, collected screenshots and request details, and reported it with exact steps. The developer fixed the issue, and I retested the fix and ran regression around checkout. This helped prevent a production issue in a critical user flow.",
    "ru": {
      "question": "Расскажите о сложном bug, который вы нашли.",
      "short": "Используйте короткий STAR-style answer: situation, task, action, result.",
      "answer": "В одном проекте я нашёл checkout issue, который возникал только при specific payment method и discount combination. Я reproduced it, collected screenshots and request details, и reported it with exact steps. Developer fixed the issue, после этого я retested the fix и ran regression around checkout. Это помогло предотвратить production issue в critical user flow."
    }
  },
  {
    "id": 72,
    "category": "Behavioral",
    "question": "Why are you looking for a new QA role?",
    "short": "Focus on growth, stronger QA process, and automation opportunities.",
    "answer": "I am looking for a role where I can continue growing as a QA engineer, work with a strong team, improve product quality, and get more opportunities to use API testing and automation. I want to contribute my manual testing experience while continuing to improve my automation skills.",
    "ru": {
      "question": "Почему вы ищете новую QA role?",
      "short": "Сфокусируйтесь на growth, stronger QA process и automation opportunities.",
      "answer": "Я ищу role, где смогу продолжать расти как QA engineer, работать с strong team, улучшать product quality и получить больше opportunities использовать API testing и automation. Я хочу применять свой manual testing experience и одновременно развивать automation skills."
    }
  }
];


const STORAGE_KEYS = {
  favorites: "qaPrepFavoritesV2",
  opened: "qaPrepOpenedV2",
  known: "qaPrepKnownV2",
  practice: "qaPrepPracticeV2",
  language: "qaPrepLanguageV4"
};

const i18n = {
  en: {
    documentTitle: "QA Interview Prep",
    appEyebrow: "QA Practice",
    appTitle: "Interview Prep",
    randomLabel: "Show random question",
    total: "Total",
    favorites: "Favorites",
    known: "I know",
    practice: "Need practice",
    questionsTab: "Questions",
    trainingTab: "Training",
    searchPlaceholder: "Search questions, e.g. regression",
    noQuestions: "No questions found.",
    trainingEyebrow: "Training mode",
    trainingTitle: "Practice like an interview",
    trainingDescription: "Choose a category, answer out loud, then compare with the example answer.",
    category: "Category",
    startTraining: "Start Training",
    resetProgress: "Reset Progress",
    showAnswer: "Show Answer",
    hideAnswer: "Hide Answer",
    knowThis: "I know this",
    needPractice: "Need practice",
    next: "Next",
    opened: "Opened",
    trainingComplete: "Training complete. Choose a category and start again.",
    noCategoryQuestions: "No questions in this category yet.",
    resetConfirm: "Reset favorites, known questions, and practice progress?",
    switchLanguage: "Switch language",
    all: "All",
    voiceEyebrow: "Voice answer",
    voiceHelp: "Tap the microphone, answer out loud, then compare your transcript with the sample answer.",
    voiceSupported: "Supported",
    voiceUnsupported: "Not supported",
    startVoice: "🎙 Start voice answer",
    stopVoice: "⏹ Stop recording",
    clearVoice: "Clear",
    transcriptLabel: "Your answer transcript",
    transcriptPlaceholder: "Your spoken or typed answer will appear here.",
    voiceReady: "Ready. Tap the microphone and speak clearly.",
    voiceListening: "Listening... speak your answer now.",
    voiceStopped: "Recording stopped. You can edit by clearing and recording again.",
    voiceNoSupport: "Voice recognition is not available in this browser. Try Safari or use manual practice.",
    voicePermission: "Microphone permission was blocked. Allow microphone access in Safari settings and try again.",
    voiceError: "Voice recognition stopped. Try again or type your answer manually.",
    checkAnswer: "Check my answer",
    score: "Score",
    feedbackEmpty: "Type or record your answer first.",
    feedbackExcellent: "Excellent answer. You covered the main points clearly.",
    feedbackGood: "Good answer. Add a few missing details to make it stronger.",
    feedbackOkay: "You are on the right track, but the answer needs more important details.",
    feedbackWeak: "This answer needs more practice. Review the sample answer and try again.",
    matchedKeywords: "Matched keywords",
    missingKeywords: "Missing keywords",
    noMatchedKeywords: "No important keywords matched yet.",
    noMissingKeywords: "No major keywords missing."
  },
  ru: {
    documentTitle: "QA подготовка к интервью",
    appEyebrow: "QA практика",
    appTitle: "Подготовка к интервью",
    randomLabel: "Показать случайный вопрос",
    total: "Всего",
    favorites: "Избранное",
    known: "Знаю",
    practice: "Нужно повторить",
    questionsTab: "Вопросы",
    trainingTab: "Тренировка",
    searchPlaceholder: "Поиск вопросов, например regression",
    noQuestions: "Вопросы не найдены.",
    trainingEyebrow: "Режим тренировки",
    trainingTitle: "Практика как на интервью",
    trainingDescription: "Выберите категорию, ответьте вслух, затем сравните с примером ответа.",
    category: "Категория",
    startTraining: "Начать тренировку",
    resetProgress: "Сбросить прогресс",
    showAnswer: "Показать ответ",
    hideAnswer: "Скрыть ответ",
    knowThis: "Я это знаю",
    needPractice: "Нужно повторить",
    next: "Дальше",
    opened: "Открыто",
    trainingComplete: "Тренировка закончена. Выберите категорию и начните снова.",
    noCategoryQuestions: "В этой категории пока нет вопросов.",
    resetConfirm: "Сбросить избранное, изученные вопросы и прогресс тренировки?",
    switchLanguage: "Переключить язык",
    all: "Все",
    voiceEyebrow: "Голосовой ответ",
    voiceHelp: "Нажмите микрофон, ответьте вслух, затем сравните текст с примером ответа.",
    voiceSupported: "Поддерживается",
    voiceUnsupported: "Не поддерживается",
    startVoice: "🎙 Начать голосовой ответ",
    stopVoice: "⏹ Остановить запись",
    clearVoice: "Очистить",
    transcriptLabel: "Текст вашего ответа",
    transcriptPlaceholder: "Ваш голосовой или напечатанный ответ появится здесь.",
    voiceReady: "Готово. Нажмите микрофон и говорите чётко.",
    voiceListening: "Слушаю... отвечайте сейчас.",
    voiceStopped: "Запись остановлена. Можно очистить и записать снова.",
    voiceNoSupport: "Распознавание голоса недоступно в этом браузере. Попробуйте Safari или тренируйтесь вручную.",
    voicePermission: "Доступ к микрофону заблокирован. Разрешите микрофон в настройках Safari и попробуйте снова.",
    voiceError: "Распознавание остановилось. Попробуйте ещё раз или ответьте вручную.",
    checkAnswer: "Проверить мой ответ",
    score: "Оценка",
    feedbackEmpty: "Сначала напишите или запишите ответ голосом.",
    feedbackExcellent: "Отличный ответ. Вы чётко покрыли основные пункты.",
    feedbackGood: "Хороший ответ. Добавьте несколько недостающих деталей, чтобы сделать его сильнее.",
    feedbackOkay: "Вы на правильном пути, но ответу не хватает важных деталей.",
    feedbackWeak: "Этот ответ нужно ещё потренировать. Посмотрите пример ответа и попробуйте снова.",
    matchedKeywords: "Совпавшие ключевые слова",
    missingKeywords: "Недостающие ключевые слова",
    noMatchedKeywords: "Пока нет совпадений с важными ключевыми словами.",
    noMissingKeywords: "Основные ключевые слова не пропущены."
  }
};

const categoryLabels = {
  en: {
    "All": "All",
    "Basics": "Basics",
    "Testing Types": "Testing Types",
    "Agile/Jira": "Agile/Jira",
    "API": "API",
    "SQL/Database": "SQL/Database",
    "Automation": "Automation",
    "Mobile": "Mobile",
    "Behavioral": "Behavioral",
    "Favorites": "Favorites",
    "Need practice": "Need practice"
  },
  ru: {
    "All": "Все",
    "Basics": "Основы",
    "Testing Types": "Типы тестирования",
    "Agile/Jira": "Agile/Jira",
    "API": "API",
    "SQL/Database": "SQL/База данных",
    "Automation": "Автоматизация",
    "Mobile": "Мобильное",
    "Behavioral": "Поведенческие",
    "Favorites": "Избранное",
    "Need practice": "Нужно повторить"
  }
};

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    const values = raw ? JSON.parse(raw) : [];
    return new Set(values.map(Number));
  } catch (error) {
    return new Set();
  }
}

function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

function loadLanguage() {
  return localStorage.getItem(STORAGE_KEYS.language) === "ru" ? "ru" : "en";
}

const state = {
  category: "All",
  search: "",
  language: loadLanguage(),
  favorites: loadSet(STORAGE_KEYS.favorites),
  opened: loadSet(STORAGE_KEYS.opened),
  known: loadSet(STORAGE_KEYS.known),
  practice: loadSet(STORAGE_KEYS.practice),
  activeMode: "browse",
  voiceTranscript: "",
  isListening: false,
  trainingQueue: [],
  trainingIndex: 0,
  currentTrainingQuestion: null
};

const categories = [...new Set(questions.map((item) => item.category))];
const filterOptions = ["All", ...categories, "Favorites", "Need practice"];

const questionList = document.querySelector("#questionList");
const questionTemplate = document.querySelector("#questionTemplate");
const searchInput = document.querySelector("#searchInput");
const filters = document.querySelector("#filters");
const emptyState = document.querySelector("#emptyState");
const randomBtn = document.querySelector("#randomBtn");
const langToggle = document.querySelector("#langToggle");
const browseTab = document.querySelector("#browseTab");
const trainingTab = document.querySelector("#trainingTab");
const browseSection = document.querySelector("#browseSection");
const trainingSection = document.querySelector("#trainingSection");
const trainCategory = document.querySelector("#trainCategory");
const startTrainingBtn = document.querySelector("#startTrainingBtn");
const resetProgressBtn = document.querySelector("#resetProgressBtn");
const trainingCard = document.querySelector("#trainingCard");
const trainingEmpty = document.querySelector("#trainingEmpty");
const trainTag = document.querySelector("#trainTag");
const trainCounter = document.querySelector("#trainCounter");
const trainQuestion = document.querySelector("#trainQuestion");
const trainHint = document.querySelector("#trainHint");
const showTrainAnswerBtn = document.querySelector("#showTrainAnswerBtn");
const trainAnswer = document.querySelector("#trainAnswer");
const knowBtn = document.querySelector("#knowBtn");
const practiceBtn = document.querySelector("#practiceBtn");
const nextTrainBtn = document.querySelector("#nextTrainBtn");
const voicePanel = document.querySelector("#voicePanel");
const voiceEyebrow = document.querySelector("#voiceEyebrow");
const voiceHelp = document.querySelector("#voiceHelp");
const voiceSupportBadge = document.querySelector("#voiceSupportBadge");
const voiceBtn = document.querySelector("#voiceBtn");
const clearVoiceBtn = document.querySelector("#clearVoiceBtn");
const voiceTranscript = document.querySelector("#voiceTranscript");
const voiceTranscriptLabel = document.querySelector("#voiceTranscriptLabel");
const checkAnswerBtn = document.querySelector("#checkAnswerBtn");
const answerFeedback = document.querySelector("#answerFeedback");
const scoreLabel = document.querySelector("#scoreLabel");
const scoreValue = document.querySelector("#scoreValue");
const scoreFill = document.querySelector("#scoreFill");
const feedbackSummary = document.querySelector("#feedbackSummary");
const feedbackDetails = document.querySelector("#feedbackDetails");
const voiceStatus = document.querySelector("#voiceStatus");
const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let finalVoiceTranscript = "";

function label(key) {
  return i18n[state.language][key] || i18n.en[key] || key;
}

function categoryName(category) {
  return categoryLabels[state.language][category] || category;
}

function questionText(item, field) {
  if (state.language === "ru" && item.ru && item.ru[field]) {
    return item.ru[field];
  }
  return item[field];
}

function saveProgress() {
  saveSet(STORAGE_KEYS.favorites, state.favorites);
  saveSet(STORAGE_KEYS.opened, state.opened);
  saveSet(STORAGE_KEYS.known, state.known);
  saveSet(STORAGE_KEYS.practice, state.practice);
}

function setLanguage(language) {
  state.language = language === "ru" ? "ru" : "en";
  localStorage.setItem(STORAGE_KEYS.language, state.language);
  updateStaticText();
  renderFilterButtons();
  renderTrainingCategories();
  renderQuestions();
  if (state.currentTrainingQuestion) showTrainingQuestion();
}

function updateStaticText() {
  document.documentElement.lang = state.language;
  document.title = label("documentTitle");

  document.querySelector("#appEyebrow").textContent = label("appEyebrow");
  document.querySelector("#appTitle").textContent = label("appTitle");
  document.querySelector("#totalLabel").textContent = label("total");
  document.querySelector("#favoriteLabel").textContent = label("favorites");
  document.querySelector("#knownLabel").textContent = label("known");
  document.querySelector("#practiceLabel").textContent = label("practice");
  browseTab.textContent = label("questionsTab");
  trainingTab.textContent = label("trainingTab");
  searchInput.placeholder = label("searchPlaceholder");
  emptyState.textContent = label("noQuestions");
  document.querySelector("#trainingEyebrow").textContent = label("trainingEyebrow");
  document.querySelector("#trainingTitle").textContent = label("trainingTitle");
  document.querySelector("#trainingDescription").textContent = label("trainingDescription");
  document.querySelector("#trainCategoryLabel").textContent = label("category");
  startTrainingBtn.textContent = label("startTraining");
  resetProgressBtn.textContent = label("resetProgress");
  knowBtn.textContent = label("knowThis");
  practiceBtn.textContent = label("needPractice");
  nextTrainBtn.textContent = label("next");
  showTrainAnswerBtn.textContent = trainAnswer.hidden ? label("showAnswer") : label("hideAnswer");
  voiceEyebrow.textContent = label("voiceEyebrow");
  voiceHelp.textContent = label("voiceHelp");
  clearVoiceBtn.textContent = label("clearVoice");
  voiceTranscriptLabel.textContent = label("transcriptLabel");
  voiceTranscript.placeholder = label("transcriptPlaceholder");
  checkAnswerBtn.textContent = label("checkAnswer");
  scoreLabel.textContent = label("score");
  updateVoiceUI();
  randomBtn.setAttribute("aria-label", label("randomLabel"));
  langToggle.setAttribute("aria-label", label("switchLanguage"));
  langToggle.textContent = state.language === "en" ? "RU" : "EN";
}

function makeFilterButton(category) {
  const button = document.createElement("button");
  button.className = "filter-btn";
  button.type = "button";
  button.dataset.category = category;
  button.textContent = categoryName(category);
  if (category === state.category) button.classList.add("active");
  button.addEventListener("click", () => {
    state.category = category;
    renderFilterButtons();
    renderQuestions();
  });
  return button;
}

function renderFilterButtons() {
  filters.innerHTML = "";
  filterOptions.forEach((category) => {
    filters.appendChild(makeFilterButton(category));
  });
}

function renderTrainingCategories() {
  const selected = trainCategory.value || "All";
  trainCategory.innerHTML = "";
  filterOptions.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = categoryName(category);
    trainCategory.appendChild(option);
  });
  trainCategory.value = filterOptions.includes(selected) ? selected : "All";
}

function matchesCategory(item, selectedCategory) {
  if (selectedCategory === "All") return true;
  if (selectedCategory === "Favorites") return state.favorites.has(item.id);
  if (selectedCategory === "Need practice") return state.practice.has(item.id);
  return item.category === selectedCategory;
}

function getSearchText(item) {
  return [
    item.category,
    categoryName(item.category),
    item.question,
    item.short,
    item.answer,
    item.ru?.question,
    item.ru?.short,
    item.ru?.answer
  ].filter(Boolean).join(" ").toLowerCase();
}

function getFilteredQuestions(category = state.category, searchValue = state.search) {
  const search = searchValue.trim().toLowerCase();

  return questions.filter((item) => {
    const categoryOk = matchesCategory(item, category);
    const searchOk = !search || getSearchText(item).includes(search);
    return categoryOk && searchOk;
  });
}

function updateStats() {
  document.querySelector("#totalCount").textContent = questions.length;
  document.querySelector("#favoriteCount").textContent = state.favorites.size;
  document.querySelector("#knownCount").textContent = state.known.size;
  document.querySelector("#practiceCount").textContent = state.practice.size;
}

function makeStatusPills(item) {
  const statuses = [];
  if (state.known.has(item.id)) statuses.push({ label: label("known"), className: "known" });
  if (state.practice.has(item.id)) statuses.push({ label: label("practice"), className: "practice" });
  if (state.opened.has(item.id)) statuses.push({ label: label("opened"), className: "" });
  return statuses;
}

function renderQuestions() {
  questionList.innerHTML = "";
  const filtered = getFilteredQuestions();
  emptyState.hidden = filtered.length > 0;

  filtered.forEach((item) => {
    const card = questionTemplate.content.cloneNode(true);
    const article = card.querySelector(".question-card");
    const tag = card.querySelector(".tag");
    const favoriteBtn = card.querySelector(".favorite-btn");
    const title = card.querySelector("h2");
    const shortAnswer = card.querySelector(".short-answer");
    const toggle = card.querySelector(".answer-toggle");
    const fullAnswer = card.querySelector(".full-answer");
    const status = card.querySelector(".card-status");

    tag.textContent = categoryName(item.category);
    title.textContent = questionText(item, "question");
    shortAnswer.textContent = questionText(item, "short");
    fullAnswer.textContent = questionText(item, "answer");
    toggle.textContent = label("showAnswer");
    favoriteBtn.textContent = state.favorites.has(item.id) ? "★" : "☆";

    makeStatusPills(item).forEach((pill) => {
      const span = document.createElement("span");
      span.className = `status-pill ${pill.className}`.trim();
      span.textContent = pill.label;
      status.appendChild(span);
    });

    favoriteBtn.addEventListener("click", () => {
      if (state.favorites.has(item.id)) {
        state.favorites.delete(item.id);
      } else {
        state.favorites.add(item.id);
      }
      saveProgress();
      updateStats();
      renderQuestions();
    });

    toggle.addEventListener("click", () => {
      const isHidden = fullAnswer.hidden;
      fullAnswer.hidden = !isHidden;
      toggle.textContent = isHidden ? label("hideAnswer") : label("showAnswer");
      state.opened.add(item.id);
      saveProgress();
      updateStats();
    });

    article.dataset.id = item.id;
    questionList.appendChild(card);
  });

  updateStats();
}

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function setMode(mode) {
  state.activeMode = mode;
  const isTraining = mode === "training";
  browseSection.hidden = isTraining;
  trainingSection.hidden = !isTraining;
  browseTab.classList.toggle("active", !isTraining);
  trainingTab.classList.toggle("active", isTraining);
}

function showTrainingQuestion() {
  const item = state.trainingQueue[state.trainingIndex];
  state.currentTrainingQuestion = item || null;

  if (!item) {
    trainingCard.hidden = true;
    trainingEmpty.hidden = false;
    trainingEmpty.textContent = label("trainingComplete");
    return;
  }

  trainingEmpty.hidden = true;
  trainingCard.hidden = false;
  trainTag.textContent = categoryName(item.category);
  trainCounter.textContent = `${state.trainingIndex + 1} / ${state.trainingQueue.length}`;
  trainQuestion.textContent = questionText(item, "question");
  trainHint.textContent = questionText(item, "short");
  trainAnswer.textContent = questionText(item, "answer");
  trainAnswer.hidden = true;
  resetVoiceTranscript();
  showTrainAnswerBtn.textContent = label("showAnswer");
  state.opened.add(item.id);
  saveProgress();
  updateStats();
}

function startTraining() {
  const selected = trainCategory.value || "All";
  const filtered = getFilteredQuestions(selected, "");
  state.trainingQueue = shuffle(filtered);
  state.trainingIndex = 0;

  if (state.trainingQueue.length === 0) {
    trainingCard.hidden = true;
    trainingEmpty.hidden = false;
    trainingEmpty.textContent = label("noCategoryQuestions");
    return;
  }

  showTrainingQuestion();
}

function markCurrentQuestion(result) {
  const item = state.currentTrainingQuestion;
  if (!item) return;

  if (result === "known") {
    state.known.add(item.id);
    state.practice.delete(item.id);
  }

  if (result === "practice") {
    state.practice.add(item.id);
    state.known.delete(item.id);
  }

  saveProgress();
  updateStats();
  renderQuestions();
  nextTrainingQuestion();
}

function nextTrainingQuestion() {
  if (!state.trainingQueue.length) return;
  stopVoiceRecognition();
  state.trainingIndex += 1;
  showTrainingQuestion();
}



const answerCheckStopWords = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "than", "that", "this", "these", "those",
  "is", "are", "was", "were", "be", "been", "being", "am", "to", "of", "in", "on", "for", "with",
  "as", "by", "from", "at", "it", "its", "into", "about", "after", "before", "between", "during",
  "i", "you", "we", "they", "he", "she", "my", "your", "our", "their", "me", "him", "her", "them",
  "can", "could", "should", "would", "will", "may", "might", "must", "do", "does", "did", "done",
  "have", "has", "had", "not", "no", "yes", "also", "usually", "first", "then", "when", "where", "what",
  "how", "why", "which", "who", "whom", "there", "here", "such", "like", "example", "examples",
  "и", "или", "но", "что", "это", "этот", "эта", "эти", "как", "когда", "где", "почему", "который",
  "которая", "которые", "для", "из", "на", "в", "во", "по", "с", "со", "от", "до", "при", "над", "под",
  "между", "после", "перед", "я", "вы", "мы", "они", "он", "она", "оно", "мой", "ваш", "наш", "их",
  "меня", "тебя", "его", "ее", "ещё", "уже", "также", "обычно", "например", "если", "то", "не", "да", "нет"
]);

const answerCheckShortTerms = new Set(["qa", "qc", "ui", "ux", "api", "sql", "db", "id", "bug"]);

function normalizeCheckToken(token) {
  let value = token.toLowerCase().replace(/^[-_.,!?;:()\[\]{}"']+|[-_.,!?;:()\[\]{}"']+$/g, "");
  if (!value) return "";
  if (answerCheckShortTerms.has(value)) return value;
  if (/^[a-z0-9+#.]+$/.test(value)) {
    value = value
      .replace(/(ization|isation|ational|fulness|ousness)$/g, "")
      .replace(/(ingly|edly|ments|ment|ness|tion|sion|able|ible|ally)$/g, "")
      .replace(/(ing|ers|er|ed|es|s)$/g, "");
  } else {
    value = value.replace(/(иями|ями|ами|ого|ему|ыми|ими|ой|ий|ый|ое|ая|яя|ые|ие|ам|ям|ах|ях|ом|ем|ов|ев|ия|ие|ию|ью|а|я|ы|и|о|е|у|ю)$/g, "");
  }
  return value;
}

function getCheckTokens(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-zа-яё0-9+#.]+/gi, " ")
    .split(/\s+/)
    .map((original) => ({ original, normalized: normalizeCheckToken(original) }))
    .filter(({ original, normalized }) => {
      if (!normalized) return false;
      if (answerCheckShortTerms.has(normalized)) return true;
      if (normalized.length < 3) return false;
      return !answerCheckStopWords.has(original) && !answerCheckStopWords.has(normalized);
    });
}

function extractExpectedKeywords(item) {
  const sourceText = `${questionText(item, "short")} ${questionText(item, "answer")}`;
  const tokenStats = new Map();

  getCheckTokens(sourceText).forEach(({ original, normalized }) => {
    const existing = tokenStats.get(normalized) || { display: original, count: 0, score: 0 };
    existing.count += 1;
    existing.score += 1 + Math.min(normalized.length, 10) / 10;
    if (original.length > existing.display.length) existing.display = original;
    tokenStats.set(normalized, existing);
  });

  return [...tokenStats.entries()]
    .map(([normalized, value]) => ({ normalized, display: value.display, score: value.score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

function scoreAnswer(item, answerText) {
  const expectedKeywords = extractExpectedKeywords(item);
  const answerTokens = getCheckTokens(answerText);
  const answerSet = new Set(answerTokens.map((token) => token.normalized));
  const matched = expectedKeywords.filter((keyword) => answerSet.has(keyword.normalized));
  const missing = expectedKeywords.filter((keyword) => !answerSet.has(keyword.normalized));
  const coverageScore = expectedKeywords.length ? matched.length / expectedKeywords.length : 0;
  const lengthScore = Math.min(answerTokens.length / 35, 1);
  const score = Math.round((coverageScore * 82) + (lengthScore * 18));

  return { score: Math.min(score, 100), matched, missing };
}

function qualityLabelForScore(score) {
  if (score >= 80) return "feedbackExcellent";
  if (score >= 60) return "feedbackGood";
  if (score >= 35) return "feedbackOkay";
  return "feedbackWeak";
}

function renderKeywordGroup(title, keywords, emptyText) {
  const wrapper = document.createElement("div");
  wrapper.className = "keyword-group";

  const heading = document.createElement("strong");
  heading.textContent = title;
  wrapper.appendChild(heading);

  const list = document.createElement("div");
  list.className = "keyword-list";

  if (keywords.length) {
    keywords.forEach((keyword) => {
      const pill = document.createElement("span");
      pill.className = "keyword-pill";
      pill.textContent = keyword.display;
      list.appendChild(pill);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "keyword-empty";
    empty.textContent = emptyText;
    list.appendChild(empty);
  }

  wrapper.appendChild(list);
  return wrapper;
}

function resetAnswerFeedback() {
  answerFeedback.hidden = true;
  answerFeedback.className = "answer-feedback";
  scoreValue.textContent = "0%";
  scoreFill.style.width = "0%";
  feedbackSummary.textContent = "";
  feedbackDetails.innerHTML = "";
}

function checkCurrentAnswer() {
  const item = state.currentTrainingQuestion;
  if (!item) return;

  const userAnswer = voiceTranscript.value.trim();
  answerFeedback.hidden = false;
  feedbackDetails.innerHTML = "";
  scoreLabel.textContent = label("score");

  if (!userAnswer) {
    answerFeedback.className = "answer-feedback quality-weak";
    scoreValue.textContent = "0%";
    scoreFill.style.width = "0%";
    feedbackSummary.textContent = label("feedbackEmpty");
    return;
  }

  const result = scoreAnswer(item, userAnswer);
  const qualityClass = result.score >= 80 ? "quality-excellent" : result.score >= 60 ? "quality-good" : result.score >= 35 ? "quality-okay" : "quality-weak";

  answerFeedback.className = `answer-feedback ${qualityClass}`;
  scoreValue.textContent = `${result.score}%`;
  scoreFill.style.width = `${result.score}%`;
  feedbackSummary.textContent = label(qualityLabelForScore(result.score));

  feedbackDetails.appendChild(renderKeywordGroup(label("matchedKeywords"), result.matched, label("noMatchedKeywords")));
  feedbackDetails.appendChild(renderKeywordGroup(label("missingKeywords"), result.missing.slice(0, 8), label("noMissingKeywords")));
}

function resetVoiceTranscript() {
  finalVoiceTranscript = "";
  state.voiceTranscript = "";
  voiceTranscript.value = "";
  resetAnswerFeedback();
  voiceStatus.textContent = SpeechRecognitionApi ? label("voiceReady") : label("voiceNoSupport");
  updateVoiceUI();
}

function updateVoiceUI(messageKey) {
  const supported = Boolean(SpeechRecognitionApi);

  voiceSupportBadge.textContent = supported ? label("voiceSupported") : label("voiceUnsupported");
  voiceSupportBadge.classList.toggle("supported", supported);
  voiceSupportBadge.classList.toggle("unsupported", !supported);

  voiceBtn.disabled = !supported;
  voiceBtn.textContent = state.isListening ? label("stopVoice") : label("startVoice");
  voiceBtn.classList.toggle("listening", state.isListening);

  if (messageKey) {
    voiceStatus.textContent = label(messageKey);
  } else if (!voiceStatus.textContent) {
    voiceStatus.textContent = supported ? label("voiceReady") : label("voiceNoSupport");
  }
}

function createRecognition() {
  if (!SpeechRecognitionApi) return null;

  const instance = new SpeechRecognitionApi();
  instance.continuous = true;
  instance.interimResults = true;
  instance.maxAlternatives = 1;

  instance.onstart = () => {
    state.isListening = true;
    updateVoiceUI("voiceListening");
  };

  instance.onresult = (event) => {
    let interimTranscript = "";

    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const transcript = event.results[index][0].transcript;
      if (event.results[index].isFinal) {
        finalVoiceTranscript += `${transcript} `;
      } else {
        interimTranscript += transcript;
      }
    }

    state.voiceTranscript = `${finalVoiceTranscript}${interimTranscript}`.trim();
    voiceTranscript.value = state.voiceTranscript;
    resetAnswerFeedback();
  };

  instance.onerror = (event) => {
    state.isListening = false;
    const permissionErrors = ["not-allowed", "service-not-allowed", "audio-capture"];
    updateVoiceUI(permissionErrors.includes(event.error) ? "voicePermission" : "voiceError");
  };

  instance.onend = () => {
    state.isListening = false;
    updateVoiceUI("voiceStopped");
  };

  return instance;
}

function startVoiceRecognition() {
  if (!SpeechRecognitionApi) {
    updateVoiceUI("voiceNoSupport");
    return;
  }

  if (!recognition) recognition = createRecognition();
  if (!recognition) return;

  recognition.lang = state.language === "ru" ? "ru-RU" : "en-US";
  finalVoiceTranscript = voiceTranscript.value ? `${voiceTranscript.value.trim()} ` : "";

  try {
    recognition.start();
  } catch (error) {
    state.isListening = false;
    updateVoiceUI("voiceError");
  }
}

function stopVoiceRecognition() {
  if (!recognition || !state.isListening) return;

  try {
    recognition.stop();
  } catch (error) {
    state.isListening = false;
    updateVoiceUI("voiceStopped");
  }
}

function toggleVoiceRecognition() {
  if (state.isListening) {
    stopVoiceRecognition();
  } else {
    startVoiceRecognition();
  }
}

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderQuestions();
});

randomBtn.addEventListener("click", () => {
  setMode("browse");
  const filtered = getFilteredQuestions();
  const list = filtered.length ? filtered : questions;
  const randomQuestion = list[Math.floor(Math.random() * list.length)];

  state.search = questionText(randomQuestion, "question");
  searchInput.value = state.search;
  state.category = "All";
  renderFilterButtons();
  renderQuestions();
});

langToggle.addEventListener("click", () => {
  setLanguage(state.language === "en" ? "ru" : "en");
});

browseTab.addEventListener("click", () => setMode("browse"));
trainingTab.addEventListener("click", () => setMode("training"));
startTrainingBtn.addEventListener("click", startTraining);

resetProgressBtn.addEventListener("click", () => {
  const confirmed = confirm(label("resetConfirm"));
  if (!confirmed) return;

  state.favorites.clear();
  state.opened.clear();
  state.known.clear();
  state.practice.clear();
  state.trainingQueue = [];
  state.trainingIndex = 0;
  state.currentTrainingQuestion = null;
  resetVoiceTranscript();
  trainingCard.hidden = true;
  trainingEmpty.hidden = true;
  saveProgress();
  updateStats();
  renderQuestions();
});

showTrainAnswerBtn.addEventListener("click", () => {
  const isHidden = trainAnswer.hidden;
  trainAnswer.hidden = !isHidden;
  showTrainAnswerBtn.textContent = isHidden ? label("hideAnswer") : label("showAnswer");
});

knowBtn.addEventListener("click", () => markCurrentQuestion("known"));
practiceBtn.addEventListener("click", () => markCurrentQuestion("practice"));
nextTrainBtn.addEventListener("click", nextTrainingQuestion);
voiceBtn.addEventListener("click", toggleVoiceRecognition);
clearVoiceBtn.addEventListener("click", resetVoiceTranscript);
checkAnswerBtn.addEventListener("click", checkCurrentAnswer);
voiceTranscript.addEventListener("input", () => {
  state.voiceTranscript = voiceTranscript.value;
  finalVoiceTranscript = voiceTranscript.value ? `${voiceTranscript.value.trim()} ` : "";
  resetAnswerFeedback();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}

updateStaticText();
renderFilterButtons();
renderTrainingCategories();
renderQuestions();
setMode("browse");
