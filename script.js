// ============================================
// نتيجة الثانوية العامة 2026 - النسخة التجريبية
// تم التطوير بواسطة Amr Developer
// ============================================

// ============================================
// البيانات الثابتة للطالب الحقيقي
// ============================================
const REAL_STUDENT = {
    name: 'هاجر اسامه',
    fullName: 'هاجر اسامه احمد احمد مطر',
    seatNumber: '602314',
    division: 'علمي علوم',
    school: 'مدرسة تجريبية',
    governorate: 'دمياط',
    total: '307.2',
    maxTotal: '320',
    percentage: '96.0',
    grade: 'ممتاز',
    status: 'نجاح'
};

// ============================================
// بيانات تجريبية عشوائية
// ============================================
const DIVISIONS = ['علمي علوم', 'علمي رياضة', 'أدبي', 'تجاري', 'صناعي', 'زراعي'];
const SCHOOLS = [
    'مدرسة النموذجية الثانوية',
    'مدرسة التجريبية للغات',
    'مدرسة المستقبل الثانوية',
    'مدرسة الأندلس الثانوية',
    'مدرسة النهضة الثانوية'
];
const GOVERNORATES = [
    'القاهرة', 'الإسكندرية', 'الجيزة', 'الشرقية', 'الدقهلية',
    'البحيرة', 'المنوفية', 'الغربية', 'كفر الشيخ', 'دمياط',
    'بورسعيد', 'الإسماعيلية', 'السويس', 'الأقصر', 'أسوان'
];
const GRADES = [
    { min: 85, label: 'ممتاز', emoji: '🏆' },
    { min: 75, label: 'جيد جداً', emoji: '⭐' },
    { min: 65, label: 'جيد', emoji: '👍' },
    { min: 50, label: 'مقبول', emoji: '📚' },
    { min: 0, label: 'غير ناجح', emoji: '💔' }
];

// ============================================
// حالة التطبيق
// ============================================
const state = {
    currentStudent: null,
    searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
    isDarkMode: localStorage.getItem('theme') === 'dark',
    isResultShowing: false
};

// ============================================
// عناصر DOM
// ============================================
const DOM = {
    loadingOverlay: document.getElementById('loadingOverlay'),
    studentNameInput: document.getElementById('studentName'),
    searchBtn: document.getElementById('searchBtn'),
    clearBtn: document.getElementById('clearBtn'),
    resultSection: document.getElementById('resultSection'),
    studentNameDisplay: document.getElementById('studentNameDisplay'),
    studentSeatNumber: document.getElementById('studentSeatNumber'),
    studentDivision: document.getElementById('studentDivision'),
    studentSchool: document.getElementById('studentSchool'),
    studentGovernorate: document.getElementById('studentGovernorate'),
    studentTotal: document.getElementById('studentTotal'),
    studentPercentage: document.getElementById('studentPercentage'),
    studentGrade: document.getElementById('studentGrade'),
    gradeText: document.getElementById('gradeText'),
    resultMessage: document.getElementById('resultMessage'),
    searchHistory: document.getElementById('searchHistory'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    printBtn: document.getElementById('printBtn'),
    pdfBtn: document.getElementById('pdfBtn'),
    shareBtn: document.getElementById('shareBtn'),
    confettiContainer: document.getElementById('confettiContainer'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    themeText: document.getElementById('themeText')
};

// ============================================
// الأدوات المساعدة
// ============================================
function generateSeatNumber() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

function generateRandomPercentage() {
    return (50 + Math.random() * 49).toFixed(1);
}

function calculateTotal(percentage, maxTotal = 320) {
    return (parseFloat(percentage) * maxTotal / 100).toFixed(1);
}

function getGrade(percentage) {
    const num = parseFloat(percentage);
    for (const grade of GRADES) {
        if (num >= grade.min) {
            return grade;
        }
    }
    return GRADES[GRADES.length - 1];
}

function randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// ============================================
// توليد بيانات طالب تجريبية
// ============================================
function generateRandomStudent(name) {
    const percentage = generateRandomPercentage();
    const grade = getGrade(percentage);
    const division = randomPick(DIVISIONS);
    
    return {
        name: name.trim(),
        fullName: name.trim(),
        seatNumber: generateSeatNumber(),
        division: division,
        school: randomPick(SCHOOLS),
        governorate: randomPick(GOVERNORATES),
        total: calculateTotal(percentage),
        maxTotal: '320',
        percentage: percentage,
        grade: grade.label,
        gradeEmoji: grade.emoji,
        status: parseFloat(percentage) >= 50 ? 'نجاح' : 'رسوب',
        isReal: false
    };
}

// ============================================
// البحث عن الطالب
// ============================================
function searchStudent(name) {
    const trimmedName = name.trim();
    if (!trimmedName) {
        showToast('يرجى إدخال اسم الطالب', 'warning');
        return null;
    }

    // التحقق من صحة الاسم
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;
    if (!arabicRegex.test(trimmedName)) {
        showToast('يرجى إدخال اسم صحيح باللغة العربية', 'error');
        return null;
    }

    // التحقق من الاسم الحقيقي (مطابق تام)
    if (trimmedName === REAL_STUDENT.name) {
        return { ...REAL_STUDENT, isReal: true };
    }

    // التحقق من سجل البحث
    const existing = state.searchHistory.find(item => item.name === trimmedName);
    if (existing && existing.student) {
        return existing.student;
    }

    // توليد بيانات تجريبية
    return generateRandomStudent(trimmedName);
}

// ============================================
// عرض النتيجة
// ============================================
function displayResult(student) {
    if (!student) return;

    state.currentStudent = student;
    state.isResultShowing = true;

    // تحديث واجهة النتيجة
    DOM.studentNameDisplay.textContent = student.fullName || student.name;
    DOM.studentSeatNumber.textContent = student.seatNumber;
    DOM.studentDivision.textContent = student.division;
    DOM.studentSchool.textContent = student.school;
    DOM.studentGovernorate.textContent = student.governorate;
    DOM.studentTotal.textContent = `${student.total} من ${student.maxTotal}`;
    DOM.studentPercentage.textContent = `${student.percentage}%`;
    DOM.studentGrade.textContent = student.grade;
    DOM.gradeText.textContent = student.grade;

    // تغيير لون التقدير
    const gradeBadge = document.querySelector('.grade-badge');
    const percentageNum = parseFloat(student.percentage);
    
    if (percentageNum >= 85) {
        gradeBadge.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        DOM.resultMessage.innerHTML = `
            <i class="fas fa-heart"></i>
            <span>🎉 تهانينا على التفوق! نتمنى لك مستقبلًا مشرقًا</span>
        `;
    } else if (percentageNum >= 75) {
        gradeBadge.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
        DOM.resultMessage.innerHTML = `
            <i class="fas fa-star"></i>
            <span>🌟 نتيجة ممتازة! استمر في التفوق</span>
        `;
    } else if (percentageNum >= 65) {
        gradeBadge.style.background = 'linear-gradient(135deg, #8b5cf6, #7c3aed)';
        DOM.resultMessage.innerHTML = `
            <i class="fas fa-thumbs-up"></i>
            <span>💪 نتيجة جيدة! واصل التقدم</span>
        `;
    } else if (percentageNum >= 50) {
        gradeBadge.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
        DOM.resultMessage.innerHTML = `
            <i class="fas fa-smile"></i>
            <span>✅ لقد نجحت! استمر في العمل الجاد</span>
        `;
    } else {
        gradeBadge.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
        DOM.resultMessage.innerHTML = `
            <i class="fas fa-sad-tear"></i>
            <span>💪 لا تيأس! النجاح في المحاولات القادمة</span>
        `;
    }

    // إظهار القسم
    DOM.resultSection.style.display = 'block';
    DOM.resultSection.style.animation = 'none';
    DOM.resultSection.offsetHeight;
    DOM.resultSection.style.animation = 'fadeInUp 0.6s ease';

    // تشغيل الكونفيتي للنجاح
    if (student.status === 'نجاح' && parseFloat(student.percentage) >= 50) {
        launchConfetti();
    }

    // إضافة إلى سجل البحث
    addToHistory(student.name);

    // التمرير إلى النتيجة
    DOM.resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    showToast('تم العثور على النتيجة بنجاح!', 'success');
}

// ============================================
// سجل البحث
// ============================================
function addToHistory(name) {
    state.searchHistory = state.searchHistory.filter(item => item.name !== name);
    state.searchHistory.unshift({ name, timestamp: Date.now() });
    
    if (state.searchHistory.length > 10) {
        state.searchHistory = state.searchHistory.slice(0, 10);
    }
    
    localStorage.setItem('searchHistory', JSON.stringify(state.searchHistory));
    renderHistory();
}

function renderHistory() {
    if (state.searchHistory.length === 0) {
        DOM.searchHistory.style.display = 'none';
        return;
    }
    
    DOM.searchHistory.style.display = 'block';
    DOM.historyList.innerHTML = '';
    
    state.searchHistory.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.textContent = item.name;
        div.addEventListener('click', () => {
            DOM.studentNameInput.value = item.name;
            handleSearch();
        });
        DOM.historyList.appendChild(div);
    });
}

function clearHistory() {
    state.searchHistory = [];
    localStorage.removeItem('searchHistory');
    renderHistory();
    showToast('تم مسح سجل البحث', 'info');
}

// ============================================
// معالجة البحث
// ============================================
function handleSearch() {
    const name = DOM.studentNameInput.value;
    if (!name.trim()) {
        showToast('يرجى إدخال اسم الطالب', 'warning');
        return;
    }

    DOM.loadingOverlay.classList.add('active');

    setTimeout(() => {
        const student = searchStudent(name);
        DOM.loadingOverlay.classList.remove('active');

        if (student) {
            displayResult(student);
        }
    }, 1500);
}

// ============================================
// وظيفة مسح الإدخال
// ============================================
function clearInput() {
    DOM.studentNameInput.value = '';
    DOM.clearBtn.style.display = 'none';
    DOM.studentNameInput.focus();
}

// ============================================
// وظيفة الطباعة
// ============================================
function printResult() {
    if (!state.currentStudent) {
        showToast('لا توجد نتيجة للطباعة', 'error');
        return;
    }

    const printWindow = window.open('', '_blank', 'width=800,height=600');
    if (!printWindow) {
        showToast('يرجى السماح للنوافذ المنبثقة', 'error');
        return;
    }

    const student = state.currentStudent;
    const html = `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
            <meta charset="UTF-8">
            <title>نتيجة الطالب - ${student.fullName || student.name}</title>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet">
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Cairo', sans-serif;
                    padding: 40px;
                    background: white;
                    color: #1e293b;
                }
                .container {
                    max-width: 700px;
                    margin: 0 auto;
                    border: 2px solid #1a56db;
                    border-radius: 16px;
                    padding: 40px;
                }
                .header {
                    text-align: center;
                    border-bottom: 2px solid #1a56db;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .header h1 {
                    color: #1a56db;
                    font-size: 24px;
                }
                .header p {
                    color: #64748b;
                    margin-top: 5px;
                }
                .info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                    margin-bottom: 30px;
                }
                .info-item {
                    padding: 12px;
                    background: #f8fafc;
                    border-radius: 8px;
                }
                .info-item label {
                    display: block;
                    font-size: 12px;
                    color: #94a3b8;
                    font-weight: 700;
                    text-transform: uppercase;
                }
                .info-item span {
                    font-size: 16px;
                    font-weight: 700;
                    color: #1e293b;
                }
                .footer {
                    text-align: center;
                    padding-top: 20px;
                    border-top: 2px solid #e2e8f0;
                    color: #94a3b8;
                    font-size: 12px;
                }
                .status-badge {
                    display: inline-block;
                    padding: 8px 24px;
                    border-radius: 50px;
                    background: #10b981;
                    color: white;
                    font-weight: 700;
                    margin-top: 20px;
                }
                @media print {
                    body { padding: 20px; }
                    .container { border-color: #000; }
                    .header h1 { color: #000; }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>نتيجة الثانوية العامة</h1>
                    <p>النسخة التجريبية 2026</p>
                </div>
                
                <div class="info-grid">
                    <div class="info-item">
                        <label>الاسم</label>
                        <span>${student.fullName || student.name}</span>
                    </div>
                    <div class="info-item">
                        <label>رقم الجلوس</label>
                        <span>${student.seatNumber}</span>
                    </div>
                    <div class="info-item">
                        <label>الشعبة</label>
                        <span>${student.division}</span>
                    </div>
                    <div class="info-item">
                        <label>المدرسة</label>
                        <span>${student.school}</span>
                    </div>
                    <div class="info-item">
                        <label>المحافظة</label>
                        <span>${student.governorate}</span>
                    </div>
                    <div class="info-item">
                        <label>المجموع</label>
                        <span>${student.total} من ${student.maxTotal}</span>
                    </div>
                    <div class="info-item">
                        <label>النسبة المئوية</label>
                        <span>${student.percentage}%</span>
                    </div>
                    <div class="info-item">
                        <label>التقدير</label>
                        <span>${student.grade}</span>
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <div class="status-badge">
                        ${student.status === 'نجاح' ? '✅ نجاح' : '❌ رسوب'}
                    </div>
                </div>
                
                <div class="footer">
                    <p>© 2026 جميع الحقوق محفوظة</p>
                    <p>تم التطوير بواسطة Amr Developer</p>
                </div>
            </div>
        </body>
        </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
        printWindow.print();
    }, 500);
}

// ============================================
// وظيفة تحميل PDF
// ============================================
function downloadPDF() {
    if (!state.currentStudent) {
        showToast('لا توجد نتيجة للتحميل', 'error');
        return;
    }

    showToast('جاري تحضير ملف PDF...', 'info');
    
    const element = DOM.resultSection;
    
    if (typeof html2canvas === 'undefined') {
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => {
            loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => {
                generatePDF(element);
            });
        });
    } else {
        generatePDF(element);
    }
}

function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = callback;
    document.head.appendChild(script);
}

function generatePDF(element) {
    if (typeof html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
        showToast('جاري تحميل المكتبات... حاول مرة أخرى', 'warning');
        return;
    }
    
    html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('نتيجة_الثانوية_العامة.pdf');
        
        showToast('تم تحميل PDF بنجاح!', 'success');
    }).catch(error => {
        console.error('خطأ في تحميل PDF:', error);
        showToast('حدث خطأ أثناء تحميل PDF', 'error');
    });
}

// ============================================
// وظيفة المشاركة
// ============================================
function shareResult() {
    if (!state.currentStudent) {
        showToast('لا توجد نتيجة للمشاركة', 'error');
        return;
    }

    const student = state.currentStudent;
    const text = `🎓 نتيجة الثانوية العامة 2026

الاسم: ${student.fullName || student.name}
رقم الجلوس: ${student.seatNumber}
الشعبة: ${student.division}
المجموع: ${student.total} من ${student.maxTotal}
النسبة: ${student.percentage}%
التقدير: ${student.grade}
الحالة: ${student.status}

تم التطوير بواسطة Amr Developer`;

    if (navigator.share) {
        navigator.share({
            title: 'نتيجة الثانوية العامة',
            text: text,
        }).then(() => {
            showToast('تمت المشاركة بنجاح!', 'success');
        }).catch(() => {});
    } else {
        navigator.clipboard.writeText(text).then(() => {
            showToast('تم نسخ النتيجة للحافظة!', 'success');
        }).catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('تم نسخ النتيجة للحافظة!', 'success');
        });
    }
}

// ============================================
// تأثير الكونفيتي
// ============================================
function launchConfetti() {
    const container = DOM.confettiContainer;
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#88ff00'];
    
    container.innerHTML = '';
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            opacity: ${Math.random() * 0.8 + 0.2};
            pointer-events: none;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            animation-delay: ${Math.random() * 2}s;
            transform: rotate(${Math.random() * 360}deg);
        `;
        container.appendChild(confetti);
    }
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
}

// ============================================
// Toast Notifications
// ============================================
function showToast(message, type = 'info') {
    const oldToasts = document.querySelectorAll('.toast-container');
    oldToasts.forEach(toast => toast.remove());

    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const container = document.createElement('div');
    container.className = 'toast-container';
    container.style.cssText = `
        position: fixed;
        top: 30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 999999;
        padding: 16px 28px;
        background: ${colors[type]};
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        font-family: 'Cairo', sans-serif;
        font-size: 1rem;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideDown 0.5s ease;
        max-width: 90%;
        direction: rtl;
    `;
    container.innerHTML = `
        <i class="fas ${icons[type]}" style="font-size: 1.3rem;"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0.7;
            padding: 0 5px;
        ">
            <i class="fas fa-times"></i>
        </button>
    `;
    document.body.appendChild(container);

    setTimeout(() => {
        if (container.parentElement) {
            container.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => container.remove(), 300);
        }
    }, 4000);
}

// ============================================
// التبديل بين الوضع المظلم والفاتح
// ============================================
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    document.documentElement.setAttribute('data-theme', state.isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light');
    
    DOM.themeIcon.className = state.isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    DOM.themeText.textContent = state.isDarkMode ? 'فاتح' : 'داكن';
}

// ============================================
// أحداث لوحة المفاتيح
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement === DOM.studentNameInput) {
        e.preventDefault();
        handleSearch();
    }
    
    if (e.key === 'Escape') {
        if (DOM.loadingOverlay.classList.contains('active')) {
            DOM.loadingOverlay.classList.remove('active');
        }
        clearInput();
    }
    
    if (e.ctrlKey && e.key === 'p' && state.isResultShowing) {
        e.preventDefault();
        printResult();
    }
});

// ============================================
// تهيئة التطبيق
// ============================================
function init() {
    if (state.isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        DOM.themeIcon.className = 'fas fa-sun';
        DOM.themeText.textContent = 'فاتح';
    }
    
    renderHistory();
    DOM.studentNameInput.focus();

    DOM.themeToggle.addEventListener('click', toggleTheme);
}

// ============================================
// ربط الأحداث
// ============================================
DOM.searchBtn.addEventListener('click', handleSearch);
DOM.clearBtn.addEventListener('click', clearInput);
DOM.clearHistoryBtn.addEventListener('click', clearHistory);
DOM.printBtn.addEventListener('click', printResult);
DOM.pdfBtn.addEventListener('click', downloadPDF);
DOM.shareBtn.addEventListener('click', shareResult);

DOM.studentNameInput.addEventListener('input', () => {
    DOM.clearBtn.style.display = DOM.studentNameInput.value ? 'block' : 'none';
});

// ============================================
// بدء التطبيق
// ============================================
document.addEventListener('DOMContentLoaded', init);

console.log('🎓 نتيجة الثانوية العامة 2026 - النسخة التجريبية');
console.log('👨‍💻 تم التطوير بواسطة Amr Developer');
console.log('📝 حقوق النشر © 2026 Amr Developer. All Rights Reserved.');