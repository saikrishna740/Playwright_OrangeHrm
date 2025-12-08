#  Playwright + TypeScript + POM + Allure — OrangeHRM Automation Framework

This framework automates **OrangeHRM** using **Playwright + TypeScript**, following industry-standard test architecture with **Page Object Model**, **parallel execution**, **cross-browser**, **JSON data-driven testing** and **HTML + Allure reporting**.

---

#  Features Included

### 🔹 Playwright Test (TypeScript)
- Fast, reliable E2E testing  
- Auto-wait, smart selectors, trace/videos/screenshots

### 🔹 Page Object Model (POM)
- Pages stored in `src/pages/`
- Clean and maintainable design

### 🔹 Test Coverage Implemented
- Login: valid, invalid, logout, session-expiry  
- PIM: create employee (data-driven)

### 🔹 Reports
- **Playwright HTML Report**
- **Allure Report** (screenshots, videos, traces)

### 🔹 Best Practices
- Parallel execution  
- Multi-browser (Chromium + Firefox)  
- JSON test data  
- Screenshots on failure  
- Traces & videos enabled  

---

#  Project Structure

```
playwright_orangehrm/
│── src/
│   └── pages/
│       ├── LoginPage.ts
│       ├── DashboardPage.ts
│       └── PIMPage.ts
│
│── tests/
│   ├── login.spec.ts
│   └── pim.spec.ts
│
│── data/
│   └── employees.json
│
│── playwright.config.ts
│── package.json
│── tsconfig.json
│── README.md
```

---

#  Setup Instructions

### 1️ Install dependencies
```
npm install
```

### 2️ Install Playwright browsers
```
npm run install:browsers
```

---

#  Running Tests

###  Run all tests
```
npm playwright test
```

###  Run single file
```
npx playwright test tests/login.spec.ts
```

###  Headed mode
```
npx playwright test --headed
```

###  Run on Chromium only
```
npx playwright test --project=chromium
```

---

#  Playwright HTML Report

Playwright automatically generates reports.

### Open the report:
```
npm run report:html
```

or:

```
npx playwright show-report
```

---

#  Allure Report (Screenshots + Traces + Videos)

### 1️ Generate Allure report:
```
npm run report:allure:generate
```

### 2️ Open Allure report:
```
npm run report:allure:open


set JAVA_HOME=C:\Program Files\Java\jdk-21
set PATH=%JAVA_HOME%\bin;%PATH%
npx allure serve allure-results
```

This will launch an interactive dashboard.

---

#  JSON Test Data

Employee data is stored in:

```
data/employees.json
```

Example:
```json
[
  { "firstName": "John", "lastName": "Doe" },
  { "firstName": "Jane", "lastName": "Smith" }
]
```

---

#  Notes

- This project uses **Playwright Test Runner** (NOT Cucumber).  
- If you want **Cucumber**, I can generate a new ZIP project for you.  
- Allure requires **JAVA 8+ installed** and `JAVA_HOME` set correctly.

---

This project includes:

✔ Playwright + TypeScript  
✔ POM Framework  
✔ Login + PIM automation  
✔ JSON Test Data  
✔ HTML + Allure Reports  
✔ Screenshots, Traces, Video  
✔ Cross-browser + Parallel execution  


