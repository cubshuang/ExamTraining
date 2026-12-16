/**
 * 測驗試卷參數設定檔 (Exam Configuration)
 * 
 * 設定說明：
 * - selector: 目標下拉選單之 CSS Selector (預設 "#qaYP")
 * - defaultExamId: 預設選取考卷 ID (網址未指定參數時使用)
 * - exams: 考卷清單陣列
 *     - id: 考卷代碼 / 識別碼 (例如: "116-1")，對應 select 的 value 與網址參數 (?exam=116-1)
 *     - name: 考卷顯示名稱 (例如: "116 年【金融市場常識】")，對應 select 顯示的文字
 *     - file: 對應的題庫資料檔案路徑 (例如: "data/Exam-116-1.js")
 */
var examSettings = {
    selector: "#qaYP",
    defaultExamId: "C-48-1",
    exams: [
        { id: "C-48-1", name: "【初階授信法規】48屆", file: "data/Exam-初階授信法規-48屆.js" },
        { id: "C-47-1", name: "【初階授信法規】47屆", file: "data/Exam-初階授信法規-47屆.js" },
        { id: "C-46-1", name: "【初階授信法規】46屆", file: "data/Exam-初階授信法規-46屆.js" },
        { id: "C-45-1", name: "【初階授信法規】45屆", file: "data/Exam-初階授信法規-45屆.js" },
        { id: "C-48-2", name: "【初階授信實務】48屆", file: "data/Exam-初階授信實務-48屆.js" },
        { id: "C-47-2", name: "【初階授信實務】47屆", file: "data/Exam-初階授信實務-47屆.js" },
        { id: "C-46-2", name: "【初階授信實務】46屆", file: "data/Exam-初階授信實務-46屆.js" },
        { id: "C-45-2", name: "【初階授信實務】45屆", file: "data/Exam-初階授信實務-45屆.js" },
        { id: "F-47-1", name: "【理財工具】47屆", file: "data/Exam-理財規劃工具-47屆.js" },
        { id: "F-48-1", name: "【理財工具】48屆", file: "data/Exam-理財規劃工具-48屆.js" },
        { id: "F-49-1", name: "【理財工具】49屆", file: "data/Exam-理財規劃工具-49屆.js" },
        { id: "F-47-2", name: "【理財規劃實務】47屆", file: "data/Exam-理財規劃實務-47屆.js" },
        { id: "F-48-2", name: "【理財規劃實務】48屆", file: "data/Exam-理財規劃實務-48屆.js" },
        { id: "F-49-2", name: "【理財規劃實務】49屆", file: "data/Exam-理財規劃實務-49屆.js" },
        { id: "R-21", name: "【風險管理】21屆", file: "data/Exam-風險管理-21屆.js" },
        { id: "R-22", name: "【風險管理】22屆", file: "data/Exam-風險管理-22屆.js" },
        { id: "R-23", name: "【風險管理】23屆", file: "data/Exam-風險管理-23屆.js" },
        { id: "116-1", name: "116 年【金融市場常識】", file: "data/Exam-116-1.js" },
        { id: "116-2", name: "116 年【職業道德】", file: "data/Exam-116-2.js" },
        { id: "116-1-new", name: "116 年【金融市場常識】新增題目", file: "data/Exam-116-1新增題目.js" },
        { id: "116-2-new", name: "116 年【職業道德】新增題目", file: "data/Exam-116-2新增題目.js" },
        { id: "I-43-1", name: "【內控法規】43期", file: "data/Exam-內控法規-43期.js" },
        { id: "I-44-1", name: "【內控法規】44期", file: "data/Exam-內控法規-44期.js" },
        { id: "I-45-1", name: "【內控法規】45期", file: "data/Exam-內控法規-45期.js" },
        { id: "I-46-1", name: "【內控法規】46期", file: "data/Exam-內控法規-46期.js" },
        { id: "I-47-1", name: "【內控法規】47期", file: "data/Exam-內控法規-47期.js" },
        { id: "I-48-1", name: "【內控法規】48期", file: "data/Exam-內控法規-48期.js" },
        { id: "I-49-1", name: "【內控法規】49期", file: "data/Exam-內控法規-49期.js" },
		{ id: "I-43-2", name: "【內控實務】43期", file: "data/Exam-內控實務-43期.js" },
        { id: "I-44-2", name: "【內控實務】44期", file: "data/Exam-內控實務-44期.js" },
        { id: "I-45-2", name: "【內控實務】45期", file: "data/Exam-內控實務-45期.js" },
        { id: "I-46-2", name: "【內控實務】46期", file: "data/Exam-內控實務-46期.js" },
        { id: "I-47-2", name: "【內控實務】47期", file: "data/Exam-內控實務-47期.js" },
        { id: "I-48-2", name: "【內控實務】48期", file: "data/Exam-內控實務-48期.js" },
        { id: "I-49-2", name: "【內控實務】49期", file: "data/Exam-內控實務-49期.js" },
    ],
    // 模擬試題測驗預設參數設定
    mockExam: {
        totalQuestions: 50, // 每次測驗預設總出題數
        // 題庫來源與各題庫抽取題數 (支援多題庫配置)
        banks: [
            {
                examId: "116-1", // 對應上方 exams 的 id
                count: 25        // 該題庫抽取題數
            },
            {
                examId: "116-2",
                count: 25
            }
        ]
    },
    // UI 介面多樣式預設設定 (主題風格與字體大小)
    uiTheme: {
        defaultTheme: "blue",       // "blue" (科技藍) | "dark" (暗黑護眼) | "green" (清新薄荷) | "sepia" (暖陽米紙) | "purple" (雅緻紫羅)
        defaultFontSize: "normal"   // "normal" (標準 100%) | "medium" (舒適 112%) | "large" (大字 125%)
    }
};

// 相容以 examConfig 直接存取考卷陣列
var examConfig = examSettings.exams;
// 模擬試題預設設定
var mockExamSettings = examSettings.mockExam;
// UI 主題樣式預設設定
var uiThemeSettings = examSettings.uiTheme;
