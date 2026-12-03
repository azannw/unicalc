// =====================================================
// UniCalc — Merit Data (2026/2025/2024/2023)
// Updated with verified data from UniversityCutoffs.json
// =====================================================

const meritData = [
  {
    id: "fast",
    name: "FAST National University",
    year: 2026,
    hasTestTypes: true,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 74.5, testType: "NU", history: [74.5, 73, 75] },
          { name: "BS Computer Science", merit: 90, testType: "NTS", history: ["-", 90, 88] },
          { name: "BS Computer Science", merit: 85.13, testType: "SAT", history: ["-", 85.13] },
          { name: "BS Software Engineering", merit: 73, testType: "NU", history: [73, 71.75, 73] },
          { name: "BS Software Engineering", merit: 90, testType: "NTS", history: ["-", 90, 86] },
          { name: "BS Artificial Intelligence", merit: 75.25, testType: "NU", history: [75.25, 73, 74] },
          { name: "BS Artificial Intelligence", merit: 90, testType: "NTS", history: ["-", 90, 86] },
          { name: "BS Artificial Intelligence", merit: 85.02, testType: "SAT", history: ["-", 85.02] },
          { name: "BS Data Science", merit: 73.5, testType: "NU", history: [73.5, 71.5, 71.5] },
          { name: "BS Data Science", merit: 90, testType: "NTS", history: ["-", 90, 86] },
          { name: "BS Cyber Security", merit: 73.25, testType: "NU", history: [73.25, 70.75, 71] },
          { name: "BS Cyber Security", merit: 90, testType: "NTS", history: ["-", 90, 86] },
          { name: "BS Electrical Engineering", merit: 76.75, testType: "NU", history: [76.75, 67.25, 65] },
          { name: "BS Electrical Engineering", merit: 75, testType: "NTS", history: ["-", 75, 82] },
          { name: "BS Computer Engineering", merit: 78.25, testType: "NU", history: [78.25, 73.5, 78] },
          { name: "BS Computer Engineering", merit: 85, testType: "NTS", history: ["-", 85, 87] },
          { name: "BS Computer Engineering", merit: 82, testType: "SAT", history: ["-", 82] },
          { name: "BS Business Analytics", merit: 83.06, testType: "SAT", history: ["-", 83.06] }
        ]
      },
      {
        campus: "Lahore",
        programs: [
          { name: "BS Computer Science", merit: 75.25, testType: "NU", history: [75.25, 76, 76] },
          { name: "BS Computer Science", merit: 90, testType: "NTS", history: ["-", 90, 88] },
          { name: "BS Computer Science", merit: 85, testType: "SAT", history: ["-", 85] },
          { name: "BS Software Engineering", merit: 75.25, testType: "NU", history: [75.25, 74, 76] },
          { name: "BS Software Engineering", merit: 90, testType: "NTS", history: ["-", 90, 87] },
          { name: "BS Software Engineering", merit: 85, testType: "SAT", history: ["-", 85] },
          { name: "BS Artificial Intelligence", merit: 77.75, testType: "NU", history: [77.75, 76] },
          { name: "BS Artificial Intelligence", merit: 90, testType: "NTS", history: ["-", 90] },
          { name: "BS Artificial Intelligence", merit: 87, testType: "SAT", history: ["-", 87] },
          { name: "BS Data Science", merit: 75.25, testType: "NU", history: [75.25, 73.75, 74] },
          { name: "BS Data Science", merit: 88, testType: "NTS", history: ["-", 88, 86] },
          { name: "BS Data Science", merit: 85, testType: "SAT", history: ["-", 85] },
          { name: "BS Cyber Security", merit: 75.05, testType: "NU", history: [75.05, 73.5] },
          { name: "BS Cyber Security", merit: 90, testType: "NTS", history: ["-", 90] },
          { name: "BS Cyber Security", merit: 85, testType: "SAT", history: ["-", 85] },
          { name: "BS Electrical Engineering", merit: 77.5, testType: "NU", history: [77.5, 66, 68] },
          { name: "BS Electrical Engineering", merit: 75, testType: "NTS", history: ["-", 75, 84] },
          { name: "BS Electrical Engineering", merit: 75, testType: "SAT", history: ["-", 75] },
          { name: "BS Civil Engineering", merit: 75.25, testType: "NU", history: [75.25, 54] },
          { name: "BS Civil Engineering", merit: 65, testType: "NTS", history: ["-", 65] },
          { name: "BS Civil Engineering", merit: 70, testType: "SAT", history: ["-", 70] },
          { name: "BBA", merit: 63, testType: "NU", history: [63, 49.67] },
          { name: "BBA", merit: 70, testType: "NTS", history: ["-", 70] },
          { name: "BBA", merit: 70, testType: "SAT", history: ["-", 70] },
          { name: "BS Accounting and Finance", merit: 63.75, testType: "NU", history: [63.75, 46.92] },
          { name: "BS Accounting and Finance", merit: 70, testType: "NTS", history: ["-", 70] },
          { name: "BS Accounting and Finance", merit: 70, testType: "SAT", history: ["-", 70] },
          { name: "BS Business Analytics", merit: 62.25, testType: "NU", history: [62.25, 61.13] },
          { name: "BS Business Analytics", merit: 75, testType: "NTS", history: ["-", 75] },
          { name: "BS Business Analytics", merit: 70, testType: "SAT", history: ["-", 70] },
          { name: "BS Financial Technologies", merit: 65.5, testType: "NU", history: [65.5, 62.57] },
          { name: "BS Financial Technologies", merit: 75, testType: "NTS", history: ["-", 75] },
          { name: "BS Financial Technologies", merit: 70, testType: "SAT", history: ["-", 70] }
        ]
      },
      {
        campus: "Karachi",
        programs: [
          { name: "BS Computer Science", merit: 67.25, testType: "NU", history: [67.25, 68, 68] },
          { name: "BS Computer Science", merit: 85, testType: "NTS", history: ["-", 85, 80] },
          { name: "BS Computer Science", merit: 75.3, testType: "SAT", history: ["-", 75.3] },
          { name: "BS Software Engineering", merit: 66.75, testType: "NU", history: [66.75, 66, 66] },
          { name: "BS Software Engineering", merit: 80, testType: "NTS", history: ["-", 80, 78] },
          { name: "BS Artificial Intelligence", merit: 70.5, testType: "NU", history: [70.5, 65.25, 67] },
          { name: "BS Artificial Intelligence", merit: 80, testType: "NTS", history: ["-", 80, 80] },
          { name: "BS Data Science", merit: 67.25, testType: "NU", history: [67.25, 65.75, 66] },
          { name: "BS Data Science", merit: 80, testType: "NTS", history: ["-", 80, 78] },
          { name: "BS Cyber Security", merit: 67.25, testType: "NU", history: [67.25, 65, 66] },
          { name: "BS Cyber Security", merit: 80, testType: "NTS", history: ["-", 80, 79] },
          { name: "BS Cyber Security", merit: 85.01, testType: "SAT", history: ["-", 85.01] },
          { name: "BS Electrical Engineering", merit: 70.5, testType: "NU", history: [70.5, 63, 60] },
          { name: "BS Electrical Engineering", merit: 70, testType: "NTS", history: ["-", 70, 70] }
        ]
      },
      {
        campus: "Peshawar",
        programs: [
          { name: "BS Computer Science", merit: 63.5, testType: "NU", history: [63.5, 56.5, 58] },
          { name: "BS Computer Science", merit: 80, testType: "NTS", history: ["-", 80, 72] },
          { name: "BS Software Engineering", merit: 63, testType: "NU", history: [63, 57.25, 59] },
          { name: "BS Software Engineering", merit: 80, testType: "NTS", history: ["-", 80, 72] },
          { name: "BS Artificial Intelligence", merit: 67, testType: "NU", history: [67, 57.5, 62] },
          { name: "BS Artificial Intelligence", merit: 80, testType: "NTS", history: ["-", 80, 80] },
          { name: "BS Computer Engineering", merit: 68, testType: "NU", history: [68, 64, 63] },
          { name: "BS Computer Engineering", merit: 80, testType: "NTS", history: ["-", 80, 70] }
        ]
      },
      {
        campus: "CFD (Chiniot-Faisalabad)",
        programs: [
          { name: "BS Computer Science", merit: 69.5, testType: "NU", history: [69.5, 65, 67] },
          { name: "BS Computer Science", merit: 83.07, testType: "SAT", history: ["-", 83.07] },
          { name: "BS Computer Science", merit: 85, testType: "NTS", history: ["-", 85, 83] },
          { name: "BS Software Engineering", merit: 68.5, testType: "NU", history: [68.5, 65.87, 66] },
          { name: "BS Software Engineering", merit: 79, testType: "NTS", history: ["-", 79, 82] },
          { name: "BS Artificial Intelligence", merit: 71.5, testType: "NU", history: [71.5, 71.9, 66] },
          { name: "BS Artificial Intelligence", merit: 84.67, testType: "SAT", history: ["-", 84.67] },
          { name: "BS Artificial Intelligence", merit: 85, testType: "NTS", history: ["-", 85, 82] },
          { name: "BS Electrical Engineering", merit: 72.25, testType: "NU", history: [72.25, 62, 60] },
          { name: "BS Electrical Engineering", merit: 75, testType: "NTS", history: ["-", 75, 75] },
          { name: "BS Computer Engineering", merit: 70.38, testType: "NU", history: ["-", 70.38] },
          { name: "BS Civil Engineering", merit: 80, testType: "NTS", history: ["-", 80] },
          { name: "BS Business Administration", merit: 60, testType: "NTS", history: ["-", 60, 70] },
          { name: "BS Business Analytics", merit: 60.25, testType: "NU", history: [60.25, 59.92] },
          { name: "BS Business Analytics", merit: 70, testType: "NTS", history: ["-", 70, 70] },
          { name: "BS Financial Technologies", merit: 62, testType: "NU", history: [62, 57] },
          { name: "BS Financial Technologies", merit: 70, testType: "NTS", history: ["-", 70, 70] }
        ]
      },
      {
        campus: "Multan",
        programs: [
          { name: "BS Computer Science", merit: 67.25, testType: "NU", history: [67.25, 65.5] },
          { name: "BS Computer Science", merit: 85, testType: "NTS", history: ["-", 85] },
          { name: "BS Computer Science", merit: 82.81, testType: "SAT", history: ["-", 82.81] },
          { name: "BS Software Engineering", merit: 66.25, testType: "NU", history: [66.25, 64] },
          { name: "BS Software Engineering", merit: 85, testType: "NTS", history: ["-", 85] },
          { name: "BS Software Engineering", merit: 82.82, testType: "SAT", history: ["-", 82.82] },
          { name: "BS Artificial Intelligence", merit: 66.75, testType: "NU", history: [66.75, 63.5] },
          { name: "BS Artificial Intelligence", merit: 85, testType: "NTS", history: ["-", 85] }
        ]
      }
    ]
  },
  {
    id: "nust",
    name: "NUST",
    year: 2026,
    meritType: "rank",
    campuses: [
      {
        campus: "SEECS Islamabad",
        programs: [
          { name: "BS Computer Science", merit: "#708", history: ["#708", "#853", "#282", "#447"] },
          { name: "BS Artificial Intelligence", merit: "#429", history: ["#429", "#642", "#298", "#566"] },
          { name: "BS Data Science", merit: "#843", history: ["#843", "#909", "#328", "#652"] },
          { name: "BE Software Engineering", merit: "#829", history: ["#829", "#846", "#115", "#378"] },
          { name: "BE Computer Engineering", merit: "#850", history: ["#850", "#1226"] },
          { name: "BE Electrical Engineering", merit: "#1199", history: ["#1199", "#1821", "#691", "#2449"] }
        ]
      },
      {
        campus: "SMME Islamabad",
        programs: [
          { name: "BE Mechanical Engineering", merit: "#1490", history: ["#1490", "#2355"] },
          { name: "BE Aerospace Engineering", merit: "#1720", history: ["#1720", "#2526"] }
        ]
      },
      {
        campus: "CEME Rawalpindi",
        programs: [
          { name: "BE Computer Engineering", merit: "#2172", history: ["#2172", "#3260", "#1072", "#2746"] },
          { name: "BE Electrical Engineering", merit: "#3311", history: ["#3311", "#5179", "#2914", "#6139"] },
          { name: "BE Mechanical Engineering", merit: "#3536", history: ["#3536", "#5422", "#2980", "#6204"] },
          { name: "BE Mechatronics Engineering", merit: "#2978", history: ["#2978", "#4144", "#1929", "#4830"] }
        ]
      },
      {
        campus: "MCS Rawalpindi",
        programs: [
          { name: "BE Electrical Engineering", merit: "#6277", history: ["#6277", "#7488", "#3432", "#7703"] },
          { name: "BE Software Engineering", merit: "#3716", history: ["#3716", "#3409", "#819", "#1262"] },
          { name: "BE Information Security", merit: "#4182", history: ["#4182", "#3979", "#1351", "#2988"] }
        ]
      },
      {
        campus: "CAE Risalpur",
        programs: [
          { name: "BE Aerospace Engineering", merit: "#2470", history: ["-", "#2470"] },
          { name: "BE Avionics Engineering", merit: "#2922", history: ["-", "#2922"] }
        ]
      },
      {
        campus: "MCE Risalpur",
        programs: [
          { name: "BE Civil Engineering", merit: "#9604", history: ["-", "#9604"] }
        ]
      },
      {
        campus: "PNEC Karachi",
        programs: [
          { name: "BS Computer Science", merit: "#4419", history: ["-", "#4419"] },
          { name: "BE Electrical Engineering", merit: "#8008", history: ["-", "#8008"] },
          { name: "BE Mechanical Engineering", merit: "#6888", history: ["-", "#6888"] },
          { name: "BE Naval Architecture", merit: "#14420", history: ["-", "#14420"] }
        ]
      },
      {
        campus: "SCME Islamabad",
        programs: [
          { name: "BE Chemical Engineering", merit: "#4157", history: ["#4157", "#5377"] },
          { name: "BE Metallurgy & Material Engineering", merit: "#6148", history: ["#6148", "#7501"] }
        ]
      },
      {
        campus: "NICE Islamabad",
        programs: [
          { name: "BE Civil Engineering", merit: "#5407", history: ["-", "#5407"] }
        ]
      },
      {
        campus: "IGIS Islamabad",
        programs: [
          { name: "BE Geoinformatics", merit: "#4579", history: ["#4579", "#6699"] }
        ]
      },
      {
        campus: "IESE Islamabad",
        programs: [
          { name: "BE Environmental Engineering", merit: "#6013", history: ["#6013", "#6915"] },
          { name: "BS Environmental Sciences", merit: "#880", history: ["#880", "#789"] }
        ]
      },
      {
        campus: "SNS Islamabad",
        programs: [
          { name: "BS Mathematics", merit: "#2294", history: ["-", "#2294"] },
          { name: "BS Physics", merit: "#1987", history: ["-", "#1987"] },
          { name: "BS Chemistry", merit: "#2098", history: ["-", "#2098"] }
        ]
      },
      {
        campus: "SINES Islamabad",
        programs: [
          { name: "BS Bioinformatics", merit: "#383", history: ["-", "#383"] }
        ]
      },
      {
        campus: "ASAB Islamabad",
        programs: [
          { name: "BS Food Science & Technology", merit: "#866", history: ["-", "#866"] },
          { name: "BS Biotechnology", merit: "#253", history: ["-", "#253"] },
          { name: "BS Agriculture", merit: "#1646", history: ["-", "#1646"] }
        ]
      },
      {
        campus: "SADA Islamabad",
        programs: [
          { name: "BS Architecture", merit: "#126", history: ["-", "#126"] },
          { name: "BS Industrial Design", merit: "#231", history: ["-", "#231"] }
        ]
      },
      {
        campus: "NBS Islamabad",
        programs: [
          { name: "BBA", merit: "#773", history: ["-", "#773"] },
          { name: "BS Accounting & Finance", merit: "#759", history: ["-", "#759"] },
          { name: "BS Tourism & Hospitality", merit: "#2809", history: ["-", "#2809"] }
        ]
      },
      {
        campus: "S3H Islamabad",
        programs: [
          { name: "BS Economics", merit: "#1248", history: ["-", "#1248"] },
          { name: "BS Mass Communication", merit: "#2692", history: ["-", "#2692"] },
          { name: "BS Public Administration", merit: "#2531", history: ["-", "#2531"] },
          { name: "BS Psychology", merit: "#2267", history: ["-", "#2267"] },
          { name: "BS Liberal Arts & Humanities", merit: "#3348", history: ["-", "#3348"] }
        ]
      },
      {
        campus: "NLS Islamabad",
        programs: [
          { name: "LLB", merit: "#264", history: ["-", "#264"] }
        ]
      },
      {
        campus: "NBC Quetta",
        programs: [
          { name: "BS Computer Science", merit: "#8419", history: ["#8419", "#14263", "#1002", "#5360"] },
          { name: "BS Artificial Intelligence", merit: "#8444", history: ["#8444", "#14410", "#1214", "#12369"] },
          { name: "BE Civil Engineering", merit: "#18691", history: ["#18691", "#15826", "#7440", "#14714"] }
        ]
      }
    ]
  },
  {
    id: "giki",
    name: "GIKI",
    year: 2025,
    meritType: "rank",
    campuses: [
      {
        campus: "Swabi",
        programs: [
          { name: "BS Computer Science", merit: "#602", history: ["#602"] },
          { name: "BS Artificial Intelligence", merit: "#670", history: ["#670"] },
          { name: "BS Software Engineering", merit: "#857", history: ["#857"] },
          { name: "BS Cyber Security", merit: "#1340", history: ["#1340"] },
          { name: "BS Data Science", merit: "#1399", history: ["#1399"] },
          { name: "BS Computer Engineering", merit: "#1358", history: ["#1358"] },
          { name: "BS Mechanical Engineering", merit: "#2241", history: ["#2241"] },
          { name: "BS Electrical Engineering", merit: "#2592", history: ["#2592"] },
          { name: "BS Civil Engineering", merit: "#3249", history: ["#3249"] },
          { name: "BS Chemical Engineering", merit: "#3391", history: ["#3391"] },
          { name: "BS Materials Science", merit: "#3374", history: ["#3374"] },
          { name: "BS Management Sciences", merit: "#800", history: ["#800"] }
        ]
      }
    ]
  },
  {
    id: "comsats",
    name: "COMSATS University",
    year: 2026,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 85.68, history: [85.68, 88.89, 88.28] },
          { name: "BS Artificial Intelligence", merit: 85.63, history: [85.63, 88.53, 87.28] },
          { name: "BS Software Engineering", merit: 84.74, history: [84.74, 86.69, 86.32] },
          { name: "BS Data Science", merit: 84.63, history: [84.63, 87.11, 86.16] },
          { name: "BS Cyber Security", merit: 85.04, history: [85.04, 87.51, 86.04] },
          { name: "BS Computer Engineering", merit: 80.51, history: [80.51, 82.14] },
          { name: "BS Electrical Engineering", merit: 72.63, history: [72.63, 70.68] }
        ]
      },
      {
        campus: "Lahore",
        programs: [
          { name: "BS Computer Science", merit: 86.57, history: [86.57, 88.18, 88.21] },
          { name: "BS Software Engineering", merit: 83.57, history: [83.57, 86.39, 86.6] },
          { name: "BS Artificial Intelligence", merit: 84.52, history: ["-", 84.52] },
          { name: "BS Computer Engineering", merit: 81.14, history: [81.14, 84.05, 83.84] },
          { name: "BS Electrical Engineering", merit: 70, history: [70, 74.93] },
          { name: "BS Business Data Analytics", merit: 73.48, history: [73.48, 75.64] }
        ]
      },
      {
        campus: "Abbottabad",
        programs: [
          { name: "BS Computer Science", merit: 81.2, history: ["-", 81.2, 80.5] },
          { name: "BS Software Engineering", merit: 80.01, history: ["-", 80.01, 79.5] }
        ]
      },
      {
        campus: "Wah",
        programs: [
          { name: "BS Computer Science", merit: 80, history: ["-", 80] },
          { name: "BS Software Engineering", merit: 80, history: ["-", 80] },
          { name: "BS Artificial Intelligence", merit: 80, history: ["-", 80] }
        ]
      },
      {
        campus: "Attock",
        programs: [
          { name: "BS Computer Science", merit: 80, history: ["-", 80] },
          { name: "BS Software Engineering", merit: 79, history: ["-", 79] },
          { name: "BS Artificial Intelligence", merit: 79, history: ["-", 79] }
        ]
      },
      {
        campus: "Sahiwal",
        programs: [
          { name: "BS Computer Science", merit: 80, history: ["-", 80] },
          { name: "BS Software Engineering", merit: 79, history: ["-", 79] },
          { name: "BS Artificial Intelligence", merit: 80, history: ["-", 80] }
        ]
      },
      {
        campus: "Vehari",
        programs: [
          { name: "BS Computer Science", merit: 80, history: ["-", 80] },
          { name: "BS Software Engineering", merit: 78, history: ["-", 78] }
        ]
      }
    ]
  },
  {
    id: "ist",
    name: "Institute of Space Technology",
    year: 2025,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 90.25, history: [90.25] },
          { name: "BS Artificial Intelligence", merit: 86.56, history: [86.56] },
          { name: "BS Data Science", merit: 85.25, history: [85.25] }
        ]
      }
    ]
  },
  {
    id: "pu",
    name: "Punjab University",
    year: 2026,
    campuses: [
      {
        campus: "Quaid-e-Azam (New) Campus — Lahore",
        programs: [
          { name: "BS Electrical Engineering", merit: '-', history: ["-", "-", 78.3] },
          { name: "BS Chemical Engineering", merit: '-', history: ["-", "-", 79.1] },
          { name: "BS Metallurgy", merit: '-', history: ["-", "-", 67.5] },
          { name: "BBA", merit: '-', history: ["-", "-", 82.91] },
          { name: "BS Banking & Finance", merit: '-', history: ["-", "-", 73.77] },
          { name: "BS Commerce", merit: '-', history: ["-", "-", 63.44] },
          { name: "BS Accounting & Finance", merit: '-', history: ["-", "-", 80.95] },
          { name: "Doctor of Pharmacy", merit: '-', history: ["-", "-", 92.36] },
          { name: "BS Psychology", merit: '-', history: ["-", "-", 83.71] },
          { name: "BS Applied Psychology", merit: '-', history: ["-", "-", 78.14] }
        ]
      },
      {
        campus: "Gujranwala Campus",
        programs: [
          { name: "BS Commerce", merit: 34.36, history: [34.36, 67.04, 40] },
          { name: "BS Accounting & Finance", merit: 67.26, history: [67.26, 85.5, 64.86] },
          { name: "BBA (Hons)", merit: 38.25, history: [38.25, 72.3, 65.04] },
          { name: "BS English", merit: 60.56, history: [60.56, 77.29, 75.13] }
        ]
      },
      {
        campus: "Jhelum Campus",
        programs: [
          { name: "BBA", merit: '-', history: ["-", "-", 48.42] },
          { name: "BS Commerce", merit: '-', history: ["-", "-", 29.19] },
          { name: "BS Mathematics", merit: '-', history: ["-", "-", 49.1] },
          { name: "BS English", merit: '-', history: ["-", "-", 45.96] }
        ]
      }
    ]
  },
  {
    id: "pucit",
    name: "Punjab University College of IT",
    year: 2026,
    campuses: [
      {
        campus: "Allama Iqbal (Old) Campus",
        programs: [
          { name: "BS Computer Science", merit: 87.26, history: ["-", 87.26, 90.17] },
          { name: "BS Software Engineering", merit: 83.28, history: ["-", 83.28, 89.62] },
          { name: "BS Information Technology", merit: 83.33, history: ["-", 83.33, 88.48] },
          { name: "BS Data Science", merit: 82.38, history: ["-", 82.38, 88.79] },
          { name: "BS Artificial Intelligence", merit: 86.38, history: ["-", 86.38, 89.1] }
        ]
      },
      {
        campus: "Quaid-e-Azam (New) Campus",
        programs: [
          { name: "BS Computer Science", merit: 86.49, history: ["-", 86.49, 90.68] },
          { name: "BS Software Engineering", merit: 86.34, history: ["-", 86.34, 89.89] },
          { name: "BS Information Technology", merit: 85.9, history: ["-", 85.9, 88.56] },
          { name: "BS Data Science", merit: 86.83, history: ["-", 86.83, 88.9] }
        ]
      },
      {
        campus: "Gujranwala Campus",
        programs: [
          { name: "BS Computer Science", merit: 85.26, history: [85.26, 85.56, 87] },
          { name: "BS Information Technology", merit: 72.83, history: [72.83, 83.93, 85] }
        ]
      }
    ]
  },
  {
    id: "bahria",
    name: "Bahria University",
    year: 2024,
    campuses: [
      {
        campus: "E-8 Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 86, history: [86] },
          { name: "BS Information Technology", merit: 83, history: [83] }
        ]
      },
      {
        campus: "H-11 Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 86, history: [86] },
          { name: "BS Software Engineering", merit: 83, history: [83] }
        ]
      }
    ]
  },
  {
    id: "pieas",
    name: "PIEAS",
    year: 2024,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computing & Information Sciences", merit: 90.6, history: [90.6] }
        ]
      }
    ]
  },
  {
    id: "ned",
    name: "NED University",
    year: 2025,
    campuses: [
      {
        campus: "Karachi",
        programs: [
          { name: "BE Software Engineering", merit: 87.53, history: [87.53, 86.86, 86.86] },
          { name: "BE Computer Systems Engineering", merit: 85.84, history: [85.84, 83.9, 83.9] },
          { name: "BS Data Science", merit: 86, history: [86] },
          { name: "BS Artificial Intelligence", merit: 86, history: [86] },
          { name: "BE Electronic Engineering", merit: 80.25, history: [80.25, 76.02, 76.82] },
          { name: "BE Electrical Engineering", merit: 80.02, history: [80.02, 79.41, 79.41] },
          { name: "BE Mechanical Engineering", merit: 78.3, history: [78.3, 73.06, 73.86] },
          { name: "BE Civil Engineering", merit: 72.34, history: [72.34, 69, 70.18] },
          { name: "BE Chemical Engineering", merit: 76, history: [76, 71.9, 73.6] },
          { name: "BE Biomedical Engineering", merit: 73.88, history: [73.88, 66.3, 62.77] }
        ]
      }
    ]
  },
  {
    id: "nutech",
    name: "NUTECH",
    year: 2024,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 87, history: [87] },
          { name: "BS Information Technology", merit: 86, history: [86] }
        ]
      }
    ]
  },
  {
    id: "air",
    name: "Air University",
    year: 2026,
    campuses: [
      {
        campus: "Islamabad (E-9)",
        programs: [
          { name: "BS Computer Science", merit: 79.65, shift: "Morning", history: [79.65, 84.73, 81.63, 76.5] },
          { name: "BS Computer Science", merit: 76.75, shift: "Evening", history: [76.75, 77.28, 70.03, 64] },
          { name: "BS Cyber Security", merit: 82.18, shift: "Morning", history: [82.18, 84.6, 79.43, 72] },
          { name: "BS Cyber Security", merit: 79, shift: "Evening", history: [79, 78.39, 70.61, 64] },
          { name: "BS Artificial Intelligence", merit: 79.65, history: [79.65, 84.09, 79.22, 72] },
          { name: "BS Software Engineering", merit: 79.16, history: [79.16, 83.04, 78.99, 72] },
          { name: "BS Data Science", merit: 79.27, history: [79.27, 83.39, 78.79, 72] },
          { name: "BS Information Technology", merit: 72.77, history: [72.77, 81.4, 77.03, 68] },
          { name: "BS Cyber Forensic & Security", merit: 78.13, history: [78.13, 81.1, 78, 70] },
          { name: "BS Gaming & Multimedia", merit: 66.21, history: [66.21, 79.5, 65.06, 60] },
          { name: "BS Embedded Systems", merit: 73.75, history: [73.75, 78.5, 75, 70] },
          { name: "BS Bio Informatics", merit: 60.06, history: [60.06, 77.8, 74, 68] },
          { name: "BS Cyber Psychology", merit: 50.28, history: [50.28, 77.7, 74, 68] },
          { name: "BE Biomedical Engineering", merit: 70.75, history: [70.75, 75.15, 73.63, 71.7] },
          { name: "BE Computer Engineering", merit: 70.83, history: [70.83, 71.17, 59.39, 54] },
          { name: "BE Mechatronics Engineering", merit: 71.81, history: [71.81, 70.9, 57.01, 52] },
          { name: "BE Mechanical Engineering", merit: 70.43, history: [70.43, 70.8, 57.89, 45] },
          { name: "BE Electrical (Electronics)", merit: 69.1, history: [69.1, 69.12, 52.45, 45] },
          { name: "BE Electrical (Power)", merit: 68.11, history: [68.11, 67.8, 50, 45] },
          { name: "BE Electrical (Telecom)", merit: 68.19, history: [68.19, 66.07, 47, 45] }
        ]
      }
    ]
  },
  {
    id: "uet",
    name: "UET (University of Engineering & Technology)",
    year: 2026,
    campuses: [
      {
        campus: "Lahore (Main Campus)",
        programs: [
          { name: "BS Computer Science", merit: 85.37, history: [85.37, 81.13, 81.83] },
          { name: "BS Data Science", merit: 84.02, history: [84.02, 79.52, 54.37] },
          { name: "BS Artificial Intelligence", merit: 82.41, history: [82.41, 78, 71.29] },
          { name: "BS Cyber Security", merit: 85.6, history: [85.6, 77] },
          { name: "BS Computer Engineering", merit: 82.11, history: [82.11, 76.25] },
          { name: "Architecture", merit: 79.35, history: [79.35, 76.01] },
          { name: "BS Architectural Engineering", merit: 80.05, history: [80.05, 74.32] },
          { name: "BS Mechanical Engineering", merit: 82.28, history: [82.28, 74.04] },
          { name: "BS Electrical Engineering", merit: 83.32, history: [83.32, 73.27] },
          { name: "BS Civil Engineering", merit: 80.96, history: [80.96, 73.21] },
          { name: "BS Mechatronics & Control Engineering", merit: 82.64, history: [82.64, 73.06] },
          { name: "BS Chemical Engineering", merit: 80.01, history: [80.01, 70.77] },
          { name: "BS Automotive Engineering", merit: 78.94, history: [78.94, 70.29] },
          { name: "BS Petroleum & Gas Engineering", merit: 79.07, history: [79.07, 69.83] },
          { name: "BS City & Regional Planning", merit: 76.17, history: [76.17, 66.48] },
          { name: "BS Industrial & Manufacturing Engineering", merit: 77.61, history: [77.61, 65.27] },
          { name: "BS Metallurgical & Materials Engineering", merit: 75.84, history: [75.84, 63.32] },
          { name: "BS Environmental Engineering", merit: 77.02, history: [77.02, 62.77] },
          { name: "BS Product & Industrial Design", merit: 71.53, history: [71.53, 62.18] },
          { name: "BS Geological Engineering", merit: 70.17, history: [70.17, 50.81] }
        ]
      },
      {
        campus: "Taxila Campus",
        programs: [
          { name: "BS Software Engineering", merit: 79.44, history: ["-", 79.44, 79.43] },
          { name: "BS Computer Science", merit: 77.98, history: ["-", 77.98, 77.97] },
          { name: "BS Computer Engineering", merit: 75.07, history: ["-", 75.07, 75.05] },
          { name: "BS Mechatronics Engineering", merit: 69.79, history: ["-", 69.79] },
          { name: "BS Mechanical Engineering", merit: 67.76, history: ["-", 67.76] },
          { name: "BS Civil Engineering", merit: 65.52, history: ["-", 65.52] },
          { name: "BS Electrical Engineering", merit: 63.07, history: ["-", 63.07] },
          { name: "BS Electronics Engineering", merit: 62.33, history: ["-", 62.33] },
          { name: "BS Telecommunication Engineering", merit: 59.55, history: ["-", 59.55] },
          { name: "BS Industrial Engineering", merit: 55.57, history: ["-", 55.57] },
          { name: "BS Environmental Engineering", merit: 53.07, history: ["-", 53.07] }
        ]
      },
      {
        campus: "KSK Campus",
        programs: [
          { name: "Biomedical Engineering", merit: 78.93, category: "A1-M", history: ["-", 78.93] },
          { name: "Biomedical Engineering", merit: 73.17, category: "A2-M", history: ["-", 73.17] },
          { name: "Energy Systems & Management", merit: 70.41, history: ["-", 70.41] },
          { name: "Electrical Engineering", merit: 68.7, history: ["-", 68.7] },
          { name: "Chemical Engineering", merit: 67.73, history: ["-", 67.73] },
          { name: "Chemical Engineering", merit: 65.21, category: "A2", history: ["-", 65.21] },
          { name: "Biomedical Engineering", merit: 65.45, history: ["-", 65.45] },
          { name: "BBA", merit: 60.41, history: ["-", 60.41] },
          { name: "Chemistry", merit: 55.72, history: ["-", 55.72] },
          { name: "Electrical Engineering", merit: 50.57, category: "Self-Finance", history: ["-", 50.57] }
        ]
      },
      {
        campus: "Faisalabad Campus",
        programs: [
          { name: "BS Computer Science", merit: 76.31, category: "Open Merit", history: ["-", 76.31] }
        ]
      },
      {
        campus: "Narowal Campus",
        programs: [
          { name: "BS Computer Science", merit: 72.3, category: "Open Merit", history: ["-", 72.3] }
        ]
      },
      {
        campus: "RCET Gujranwala",
        programs: [
          { name: "BS Computer Science", merit: 72.04, category: "Open Merit", history: ["-", 72.04] }
        ]
      }
    ]
  },
  {
    id: "itu",
    name: "Information Technology University",
    year: 2026,
    campuses: [
      {
        campus: "Lahore",
        programs: [
          { name: "BS Software Engineering", merit: 79.02, history: [79.02, 83.05] },
          { name: "BS Computer Science", merit: 79.5, history: [79.5, 81.27] },
          { name: "BS Artificial Intelligence", merit: 81.32, history: [81.32, 80.81] },
          { name: "BS Computer Engineering", merit: 74.09, history: [74.09, 77] },
          { name: "BS Financial Technology", merit: 55.33, history: [55.33, 62.09] },
          { name: "BS Management & Technology", merit: 55.33, history: [55.33, 61.27] },
          { name: "BS Electrical Engineering", merit: 60.02, history: [60.02, 60.12] },
          { name: "BS Economics with Data Science", merit: 60.09, history: [60.09, 53.34] }
        ]
      }
    ]
  },
  // =====================================================
  // UHS — Punjab Medical Colleges (via MDCAT)
  // =====================================================
  {
    id: "uhs",
    name: "UHS (Punjab Medical Colleges)",
    year: 2025,
    campuses: [
      // ---- Government Medical Colleges ----
      {
        campus: "King Edward Medical University (KEMU), Lahore",
        programs: [
          { name: "MBBS", merit: 94.9167, category: "Government", history: [94.9167, 96.0591, 93.6773] }
        ]
      },
      {
        campus: "Allama Iqbal Medical College (AIMC), Lahore",
        programs: [
          { name: "MBBS", merit: 94.2727, category: "Government", history: [94.2727, 95.5955, 92.9364] }
        ]
      },
      {
        campus: "Services Institute of Medical Sciences (SIMS), Lahore",
        programs: [
          { name: "MBBS", merit: 94.2727, category: "Government", history: [94.2727, 95.2682, 92.3864] }
        ]
      },
      {
        campus: "Ameer ud Din Medical College (AMC), Lahore",
        programs: [
          { name: "MBBS", merit: 94.0788, category: "Government", history: [94.0788, 94.7309, 91.9364] }
        ]
      },
      {
        campus: "Rawalpindi Medical College (RMC), Rawalpindi",
        programs: [
          { name: "MBBS", merit: 93.997, category: "Government", history: [93.997, 94.7364, 92.35] }
        ]
      },
      {
        campus: "Fatima Jinnah Medical University (FJMC), Lahore",
        programs: [
          { name: "MBBS", merit: 93.8697, category: "Government", history: [93.8697, 94.6652, 91.65] }
        ]
      },
      {
        campus: "Punjab Medical College (PMC), Faisalabad",
        programs: [
          { name: "MBBS", merit: 93.8652, category: "Government", history: [93.8652, 94.5818, 91.6] }
        ]
      },
      {
        campus: "Quaid-e-Azam Medical College (QAMC), Bahawalpur",
        programs: [
          { name: "MBBS", merit: 93.811, category: "Government", history: [93.811, 94.5485, 91.5] }
        ]
      },
      {
        campus: "Gujranwala Medical College (GMC), Gujranwala",
        programs: [
          { name: "MBBS", merit: 93.7879, category: "Government", history: [93.7879, 94.4864, 91.4682] }
        ]
      },
      {
        campus: "Sahiwal Medical College (SLMC), Sahiwal",
        programs: [
          { name: "MBBS", merit: 93.7636, category: "Government", history: [93.7636, 94.4364, 91.3364] }
        ]
      },
      {
        campus: "Khawaja Muhammad Safdar Medical College, Sialkot",
        programs: [
          { name: "MBBS", merit: 93.7364, category: "Government", history: [93.7364, 94.4273, 91.4] }
        ]
      },
      {
        campus: "Nawaz Sharif Medical College (NSMC), Gujrat",
        programs: [
          { name: "MBBS", merit: 93.7091, category: "Government", history: [93.7091, 94.3697, 91.3227] }
        ]
      },
      {
        campus: "Sargodha Medical College (SMC), Sargodha",
        programs: [
          { name: "MBBS", merit: 93.6899, category: "Government", history: [93.6899, 94.3652, 91.2864] }
        ]
      },
      {
        campus: "D.G. Khan Medical College (DGMC), D.G. Khan",
        programs: [
          { name: "MBBS", merit: 93.6596, category: "Government", history: [93.6596, 94.3258, 91.2045] }
        ]
      },
      {
        campus: "Sheikh Zayed Medical College (SZMC), Rahim Yar Khan",
        programs: [
          { name: "MBBS", merit: 93.6394, category: "Government", history: [93.6394, 94.3409, 91.2136] }
        ]
      },
      {
        campus: "Nishtar Medical College (NMC), Multan",
        programs: [
          { name: "MBBS", merit: 93.6273, category: "Government", history: [93.6273, 95.1409, 91.2091] }
        ]
      },
      {
        campus: "Narowal Medical College, Narowal",
        programs: [
          { name: "MBBS", merit: 93.6273, category: "Government", history: [93.6273, 94.2727] }
        ]
      },
      // ---- Private Medical Colleges ----
      {
        campus: "Al Aleem Medical College, Lahore",
        programs: [
          { name: "MBBS", merit: 92.71, category: "Private", history: [92.71] }
        ]
      },
      {
        campus: "Sharif Medical & Dental College, Lahore",
        programs: [
          { name: "MBBS", merit: 91.66, category: "Private", history: [91.66] }
        ]
      },
      {
        campus: "Shalamar Medical & Dental College, Lahore",
        programs: [
          { name: "MBBS", merit: 90.64, category: "Private", history: [90.64] }
        ]
      },
      {
        campus: "FMH College, Lahore",
        programs: [
          { name: "MBBS", merit: 90.13, category: "Private", history: [90.13] }
        ]
      },
      {
        campus: "Lahore Medical & Dental College",
        programs: [
          { name: "MBBS", merit: 88.69, category: "Private", history: [88.69] }
        ]
      },
      {
        campus: "Rashid Latif Medical College",
        programs: [
          { name: "MBBS", merit: 86.28, category: "Private", history: [86.28] }
        ]
      },
      {
        campus: "Akhtar Saeed Medical & Dental College",
        programs: [
          { name: "MBBS", merit: 81.77, category: "Private", history: [81.77] }
        ]
      },
      {
        campus: "University College of Medicine (UCMD)",
        programs: [
          { name: "MBBS", merit: 79.07, category: "Private", history: [79.07] }
        ]
      },
      {
        campus: "Avicenna Medical College",
        programs: [
          { name: "MBBS", merit: 77.80, category: "Private", history: [77.80] }
        ]
      },
      {
        campus: "Central Park Medical College",
        programs: [
          { name: "MBBS", merit: 77.35, category: "Private", history: [77.35] }
        ]
      }
    ]
  },
  // =====================================================
  // NUMS — Military Medical Colleges
  // =====================================================
  {
    id: "nums",
    name: "NUMS (National University of Medical Sciences)",
    year: 2025,
    campuses: [
      {
        campus: "Army Medical College, Rawalpindi",
        programs: [
          { name: "MBBS", merit: "Closed for civilians", history: [95.20, 94.2608, 95.2035] }
        ]
      },
      {
        campus: "CMH Institute of Medical Sciences, Bahawalpur Cantt",
        programs: [
          { name: "MBBS", merit: 84.8045, history: [84.8045, 84.0653, 92.9799] }
        ]
      },
      {
        campus: "CMH Multan Institute of Medical Sciences, Multan Cantt",
        programs: [
          { name: "MBBS", merit: 86.538, history: [86.538, 86.5182, 92.2742] }
        ]
      },
      {
        campus: "CMH Lahore Medical College and Institute of Dentistry, Lahore Cantt",
        programs: [
          { name: "MBBS", merit: 85.3227, history: [85.3227, 85.9998, 91.9942] }
        ]
      },
      {
        campus: "CMH Kharian Medical College, Kharian Cantt",
        programs: [
          { name: "MBBS", merit: 84.3277, history: [84.3277, 85.9998, 91.9415] }
        ]
      },
      {
        campus: "Wah Medical College, Wah Cantt",
        programs: [
          { name: "MBBS", merit: 84.1045, history: [84.1045, 83.5199, 90.9799] }
        ]
      },
      {
        campus: "HITEC Institute of Medical Sciences, Taxila Cantt",
        programs: [
          { name: "MBBS", merit: 83.9712, history: [83.9712, 83.4574, 89.8814] }
        ]
      },
      {
        campus: "FUMC (Fauji Foundation), Islamabad",
        programs: [
          { name: "MBBS", merit: 90.90, history: [90.90] },
          { name: "BDS", merit: 88.61, history: [88.61] }
        ]
      },
      {
        campus: "Fazaia Medical College, Islamabad",
        programs: [
          { name: "MBBS", merit: 89.93, history: [89.93] }
        ]
      },
      {
        campus: "KIMS, Karachi",
        programs: [
          { name: "MBBS", merit: 88.87, history: [88.87] }
        ]
      },
      {
        campus: "BUMDC, Karachi",
        programs: [
          { name: "MBBS", merit: 87.47, history: [87.47] },
          { name: "BDS", merit: 80.78, history: [80.78] }
        ]
      },
      {
        campus: "Fazaia Ruth Pfau, Karachi",
        programs: [
          { name: "MBBS", merit: 86.90, history: [86.90] }
        ]
      },
      {
        campus: "QIMS, Quetta",
        programs: [
          { name: "MBBS", merit: 84.94, history: [84.94] }
        ]
      }
    ]
  },
  // =====================================================
  // IIU — International Islamic University
  // =====================================================
  {
    id: "iiu",
    name: "International Islamic University",
    year: 2025,
    campuses: [
      {
        campus: "Islamabad",
        programs: [
          { name: "BS Computer Science", merit: 80, history: [80] },
          { name: "BS Software Engineering", merit: 81, history: [81] },
          { name: "BS Information Technology", merit: 73.5, history: [73.5] },
          { name: "BS Electrical Engineering", merit: 71, history: [71] },
          { name: "BS Mechanical Engineering", merit: 71, history: [71] },
          { name: "BS Civil Engineering", merit: 71, history: [71] }
        ]
      }
    ]
  },
  // =====================================================
  // MUET — Mehran University of Engineering & Technology
  // Cutoff data to be added once official merit lists are parsed
  // =====================================================
  {
    id: "muet",
    name: "MUET Jamshoro",
    year: 2025,
    campuses: []
  },
  // =====================================================
  // UOG — University of Gujrat
  // Cutoff data to be added once UOG merit lists are parsed
  // =====================================================
  {
    id: "uog",
    name: "University of Gujrat",
    year: 2025,
    campuses: []
  }
];

// =====================================================
// Helper Functions
// =====================================================

function getMeritDataById(universityId) {
  return meritData.find(uni => uni.id === universityId) || null;
}

function formatMeritValue(merit) {
  if (typeof merit === 'number') {
    return merit.toFixed(2) + '%';
  }
  return merit;
}

// =====================================================
// Mathematical Admission Prediction Model
// Uses linear regression + normal distribution CDF
// =====================================================

/**
 * Standard normal CDF approximation (Abramowitz & Stegun)
 * Accurate to ~1.5e-7
 */
function normalCDF(x) {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x) / Math.SQRT2;

  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

  return 0.5 * (1.0 + sign * y);
}

/**
 * Linear regression on historical data points.
 * history[0] = most recent year, history[1] = year before, etc.
 * Returns { slope, intercept, predicted, residualStd }
 */
function linearRegression(history) {
  const n = history.length;
  if (n < 2) return null;

  // History convention: [newest, ..., oldest] (index 0 = most recent year).
  // Reverse to chronological order for regression (x=0 is oldest).
  const reversed = [...history].reverse();

  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += reversed[i];
    sumXY += i * reversed[i];
    sumX2 += i * i;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Predicted value for next year (x = n)
  const predicted = slope * n + intercept;

  // Calculate residual standard deviation
  let sumResidualSq = 0;
  for (let i = 0; i < n; i++) {
    const predicted_i = slope * i + intercept;
    sumResidualSq += Math.pow(reversed[i] - predicted_i, 2);
  }
  // Use n-1 for unbiased estimate, minimum 1 to avoid division by zero
  const residualStd = Math.sqrt(sumResidualSq / Math.max(n - 1, 1));

  return { slope, intercept, predicted, residualStd };
}

/**
 * Calculate admission probability using statistical model.
 *
 * Model: The next year's merit cutoff is modeled as a normal distribution
 * centered on the linear regression prediction, with spread based on
 * historical residual variance + inherent uncertainty.
 *
 * P(admission) = P(cutoff <= userAggregate) = CDF(userAggregate | predicted, sigma)
 *
 * @param {string} universityId
 * @param {string} programName
 * @param {number} userAggregate
 * @param {string|null} campus
 * @returns {object|null} Prediction result
 */
function calculateAdmissionPrediction(universityId, programName, userAggregate, campus = null, testType = null) {
  const uniData = getMeritDataById(universityId);
  if (!uniData) return null;

  let program = null;
  let matchedCampus = null;
  for (const c of uniData.campuses) {
    if (campus && c.campus !== campus) continue;
    program = c.programs.find(p => {
      if (p.name !== programName) return false;
      if (testType && p.testType && p.testType !== testType) return false;
      return true;
    });
    if (program) {
      matchedCampus = c.campus;
      break;
    }
  }

  if (!program || !program.history) return null;

  // Rank-based universities (NUST, GIKI) - can't do percentage prediction
  if (uniData.meritType === 'rank') {
    return {
      type: 'rank',
      currentMerit: program.merit,
      message: 'Merit is rank-based. Compare your NET/entry test rank against the closing rank shown above.'
    };
  }

  // Extract numeric history values
  const numericHistory = program.history.filter(h => typeof h === 'number');
  if (numericHistory.length === 0) return null;

  const currentMerit = typeof program.merit === 'number' ? program.merit : null;
  const avgMerit = numericHistory.reduce((a, b) => a + b, 0) / numericHistory.length;
  const minMerit = Math.min(...numericHistory);
  const maxMerit = Math.max(...numericHistory);

  let predictedMerit, sigma;

  if (numericHistory.length >= 4) {
    // Use linear regression for trend prediction (need 4+ points for meaningful fit)
    const reg = linearRegression(numericHistory);
    const latest = numericHistory[0]; // most recent year (convention: newest first)

    // Gradually trust the regression as more data accumulates.
    // 4 pts → 50%, 5+ pts → full regression.
    const confidence = Math.min(1, 0.5 + (numericHistory.length - 4) * 0.5);

    // Cap extrapolation to prevent outlier-driven wild predictions
    const MAX_DELTA = 5;
    let delta = (reg.predicted - latest) * confidence;
    delta = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, delta));
    predictedMerit = latest + delta;

    // Sigma = max of residual std and a minimum uncertainty of 1.5%
    // Also add base uncertainty that scales with how few data points we have
    const dataUncertainty = 3.0 / Math.sqrt(numericHistory.length);
    sigma = Math.max(reg.residualStd, 1.5) + dataUncertainty;
  } else {
    // ≤3 data points — not enough for a reliable trend.
    // Nudge latest merit up by 1 since cutoffs generally rise year over year.
    predictedMerit = Math.min(100, numericHistory[0] + 1);
    // Use wider uncertainty since we have little data
    sigma = numericHistory.length === 3 ? 3.0 : (numericHistory.length === 2 ? 3.5 : 4.0);
  }

  // Clamp predicted merit to reasonable range
  predictedMerit = Math.max(0, Math.min(100, predictedMerit));

  // Calculate z-score: how many std devs above the predicted cutoff is the user
  const zScore = (userAggregate - predictedMerit) / sigma;

  // P(admission) = P(cutoff <= userAggregate)
  let probability = normalCDF(zScore);

  // Clamp probability to [0.02, 0.98] to avoid giving false certainty
  probability = Math.max(0.02, Math.min(0.98, probability));
  const probabilityPercent = Math.round(probability * 100);

  // Determine status category with text labels
  let status, label, message;
  if (probabilityPercent >= 80) {
    status = 'high';
    label = 'High';
    message = `Strong chances! Your aggregate is well above the projected cutoff of ~${predictedMerit.toFixed(1)}%.`;
  } else if (probabilityPercent >= 55) {
    status = 'good';
    label = 'Good';
    message = `Good chances. Your aggregate is above the projected cutoff of ~${predictedMerit.toFixed(1)}%.`;
  } else if (probabilityPercent >= 30) {
    status = 'low';
    label = 'Low';
    message = `Borderline. Your aggregate is near the projected cutoff of ~${predictedMerit.toFixed(1)}%. Apply and prepare backup options.`;
  } else {
    status = 'poor';
    label = 'Poor';
    message = `Unlikely. The projected cutoff is ~${predictedMerit.toFixed(1)}%. Consider alternate campuses or programs.`;
  }

  return {
    type: 'percentage',
    currentMerit: currentMerit,
    predictedMerit: predictedMerit.toFixed(2),
    avgMerit: avgMerit.toFixed(2),
    minMerit: minMerit.toFixed(2),
    maxMerit: maxMerit.toFixed(2),
    userAggregate: userAggregate,
    probability: probabilityPercent + '%',
    probabilityRaw: probability,
    label: label,
    status: status,
    message: message,
    sigma: sigma.toFixed(2),
    trend: numericHistory.length >= 2 ? (numericHistory[0] > numericHistory[numericHistory.length - 1] ? 'rising' : 'falling') : 'unknown'
  };
}
