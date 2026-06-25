/**
 * Zenith OS - Enterprise Core Script (100% Fully Responsive Edition)
 */

const appState = {
    currentView: 'dashboard',
    searchQuery: '',
    kanbanTasks: [
        { id: 't1', title: 'إعداد حماية الـ JWT Tokens', desc: 'تأمين خوادم المصادقة والـ Sessions في الـ Backend.', priority: 'high', date: '2026-07-01', column: 'backlog' },
        { id: 't2', title: 'ربط وتجربة بوابة Stripe', desc: 'تجهيز الدفع الفوري وفحص خطط الاشتراكات الـ SaaS.', priority: 'medium', date: '2026-07-10', column: 'inprogress' }
    ],
    marketingCampaigns: [
        { id: 'c1', name: 'إعلانات جوجل - الربع الثالث', platform: 'Google Ads', budget: '$4,500', status: 'نشط', leads: '1,240 عميل' },
        { id: 'c2', name: 'الحملة البريدية للمطورين', platform: 'Email Newsletter', budget: '$800', status: 'مسودة', leads: '0' }
    ]
};

// الـ Router المسؤول عن توليد الواجهات الأربعة بشكل متجاوب بالكامل
const ViewRouter = {
    dashboard: () => `
        <div class="p-4 md:p-8 h-full overflow-y-auto view-animate-entry space-y-6">
            <div>
                <h2 class="text-xl md:text-2xl font-bold text-slate-900">لوحة الإحصائيات الفورية للمؤسسة 📈</h2>
                <p class="text-xs text-slate-500 mt-1">متابعة الأداء المالي والعمليات الجارية حالياً.</p>
            </div>
            
            <!-- شبكة كروت متجاوبة: عمود واحد في الموبايل، 3 في الشاشات الكبيرة -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                    <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">العائد المالي الصافي</p>
                    <h3 class="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">$24,850.00</h3>
                    <span class="text-xs text-emerald-600 block mt-2"><i class="fa-solid fa-arrow-up"></i> +14% عن الشهر الماضي</span>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                    <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">المشتركين النشطين</p>
                    <h3 class="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">1,420 مستخدم</h3>
                    <span class="text-xs text-indigo-600 block mt-2"><i class="fa-solid fa-user-plus"></i> تحديث مباشر فوري</span>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm sm:col-span-2 lg:col-span-1">
                    <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">معدل نجاح طلبات الـ API</p>
                    <h3 class="text-2xl md:text-3xl font-extrabold text-emerald-600 mt-2">99.98%</h3>
                    <span class="text-xs text-slate-400 block mt-2">مستقر ويعمل بكفاءة</span>
                </div>
            </div>
            
            <!-- حاوية الرسم البياني المتجاوبة -->
            <div class="bg-white p-4 md:p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <h4 class="font-bold text-slate-800 text-sm md:text-base mb-4">مخطط المبيعات والنمو العام</h4>
                <div class="relative w-full h-60 md:h-72"><canvas id="analyticsChart"></canvas></div>
            </div>
        </div>
    `,
    kanban: () => `
        <div class="h-full flex flex-col view-animate-entry">
            <div class="p-4 md:p-6 bg-white border-b shrink-0">
                <h2 class="text-lg md:text-xl font-bold text-slate-900">لوحة التحكم في المهام الفنية والبرمجة</h2>
                <p class="text-xs text-slate-500 mt-0.5">اسحب كروت المهام يميناً ويساراً للتنقل بين بيئات التطوير.</p>
            </div>
            
            <!-- حاوية الأعمدة: تدعم التمرير الأفقي المريح جداً على الشاشات الصغيرة والتلفونات دون إفساد الموقع -->
            <div class="flex-1 p-4 md:p-6 overflow-x-auto flex space-x-4 md:space-x-6 space-x-reverse items-start bg-slate-50">
                
                <!-- عمود: Backlog -->
                <div class="bg-slate-100 border border-slate-200 w-72 md:w-80 min-w-[18rem] md:min-w-[20rem] rounded-2xl p-4 flex flex-col max-h-full" data-column-id="backlog">
                    <div class="flex justify-between items-center mb-3 px-1">
                        <span class="font-bold text-slate-700 text-xs md:text-sm">قائمة الانتظار (Backlog)</span>
                        <span class="bg-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-md font-bold" id="c-backlog">0</span>
                    </div>
                    <div class="task-list space-y-3 overflow-y-auto flex-1 p-1 min-h-[200px]" id="list-backlog"></div>
                </div>

                <!-- عمود: In Progress -->
                <div class="bg-slate-100 border border-slate-200 w-72 md:w-80 min-w-[18rem] md:min-w-[20rem] rounded-2xl p-4 flex flex-col max-h-full" data-column-id="inprogress">
                    <div class="flex justify-between items-center mb-3 px-1">
                        <span class="font-bold text-slate-700 text-xs md:text-sm">قيد البرمجة والتنفيذ</span>
                        <span class="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-md font-bold" id="c-inprogress">0</span>
                    </div>
                    <div class="task-list space-y-3 overflow-y-auto flex-1 p-1 min-h-[200px]" id="list-inprogress"></div>
                </div>

                <!-- عمود: Done -->
                <div class="bg-slate-100 border border-slate-200 w-72 md:w-80 min-w-[18rem] md:min-w-[20rem] rounded-2xl p-4 flex flex-col max-h-full" data-column-id="done">
                    <div class="flex justify-between items-center mb-3 px-1">
                        <span class="font-bold text-slate-700 text-xs md:text-sm">مراجعة الجودة والـ QA</span>
                        <span class="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-md font-bold" id="c-done">0</span>
                    </div>
                    <div class="task-list space-y-3 overflow-y-auto flex-1 p-1 min-h-[200px]" id="list-done"></div>
                </div>
            </div>
        </div>
    `,
    marketing: () => `
        <div class="p-4 md:p-8 h-full overflow-y-auto view-animate-entry space-y-6">
            <div>
                <h2 class="text-xl md:text-2xl font-bold text-slate-900">مراقب الحملات الإعلانية والتسويقية 📣</h2>
                <p class="text-xs text-slate-500 mt-1">تحليل التكاليف والعملاء المستهدفين للمنصة.</p>
            </div>
            
            <!-- التفاف الجداول بـ overflow-x-auto لحمايتها في الجوال -->
            <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm overflow-x-auto w-full">
                <table class="w-full text-right border-collapse min-w-[600px]">
                    <thead>
                        <tr class="bg-slate-50 border-b text-xs font-bold text-slate-500 uppercase">
                            <th class="p-4">اسم الحملة</th>
                            <th class="p-4">المنصة</th>
                            <th class="p-4">الميزانية</th>
                            <th class="p-4">الحالة</th>
                            <th class="p-4">العملاء المحتملين</th>
                        </tr>
                    </thead>
                    <tbody class="text-xs md:text-sm divide-y" id="marketing-table-body"></tbody>
                </table>
            </div>
        </div>
    `,
    settings: () => `
        <div class="p-4 md:p-8 h-full overflow-y-auto view-animate-entry max-w-3xl space-y-6">
            <div>
                <h2 class="text-xl md:text-2xl font-bold text-slate-900">إعدادات النظام والأمان ⚙️</h2>
                <p class="text-xs text-slate-500 mt-1">إدارة الحساب ومفاتيح خوادم السيرفر الأساسية.</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                <h4 class="font-bold text-slate-800 border-b pb-2 text-xs md:text-sm">البيانات الأساسية للمسؤول</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-[11px] text-slate-500 font-bold mb-1">اسم العرض</label>
                        <input type="text" class="w-full border p-2.5 rounded-xl text-xs md:text-sm outline-none focus:border-indigo-600" value="المهندسة منة محمد">
                    </div>
                    <div>
                        <label class="block text-[11px] text-slate-500 font-bold mb-1">البريد الإلكتروني</label>
                        <input type="email" class="w-full border p-2.5 rounded-xl text-xs md:text-sm outline-none focus:border-indigo-600" value="Menna.Mohamed@zenith.io">
                    </div>
                </div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                <h4 class="font-bold text-slate-800 border-b pb-2 text-xs md:text-sm">مفاتيح السيرفر (Production API Keys)</h4>
                <div class="bg-slate-50 p-3 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center font-mono text-[11px] text-slate-600 gap-2">
                    <span class="break-all">sk_live_2026_zenith_enterprise_secret_key_99x8a</span>
                    <button onclick="alert('تم نسخ المفتاح بأمان!')" class="text-indigo-600 font-sans font-bold hover:underline shrink-0">نسخ المفتاح</button>
                </div>
            </div>
        </div>
    `
};

// وظيفة الفتح والإغلاق المتجاوب للقائمة الجانبية (Mobile Sidebar Drawer Control)
function toggleMobileSidebar(open) {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (open) {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.add('opacity-100'), 10);
    } else {
        sidebar.classList.add('translate-x-full');
        overlay.classList.remove('opacity-100');
        setTimeout(() => overlay.classList.add('hidden'), 300);
    }
}

// دالة التبديل والـ Routing بين الواجهات
function switchView(viewName) {
    appState.currentView = viewName;
    const mainContent = document.getElementById('main-content');
    
    mainContent.innerHTML = ViewRouter[viewName]();

    // تحديث الأزرار النشطة بصرياً في الـ Sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-view') === viewName) {
            link.className = "nav-link w-full flex items-center px-4 py-3 rounded-xl font-semibold transition bg-indigo-600 text-white shadow-md shadow-indigo-600/10";
        } else {
            link.className = "nav-link w-full flex items-center px-4 py-3 rounded-xl font-medium transition text-slate-400 hover:bg-slate-800/50 hover:text-white";
        }
    });

    // تشغيل أكواد الجرافيكس والبيانات الخاصة بكل صفحة بشكل مستقل
    if (viewName === 'dashboard') initDashboardChart();
    if (viewName === 'kanban') renderKanbanCards();
    if (viewName === 'marketing') renderMarketingData();
    
    updateGlobalHeaderButton();
    
    // إغلاق المنيو تلقائياً في الجوال بعد اختيار الصفحة حتى لا يضطر المستخدم لإغلاقها يدوياً
    toggleMobileSidebar(false);
}

// رسم بياني متجاوب تماماً يتكيف مع حجم الحاوية الأب
function initDashboardChart() {
    const ctx = document.getElementById('analyticsChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
            datasets: [{
                label: 'الأرباح ($)',
                data: [12000, 18500, 15400, 24850],
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.04)',
                borderWidth: 2.5,
                fill: true,
                tension: 0.35
            }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } },
            scales: { y: { ticks: { font: { size: 10 } } }, x: { ticks: { font: { size: 10 } } } }
        }
    });
}

function renderKanbanCards() {
    const columns = ['backlog', 'inprogress', 'done'];
    columns.forEach(col => { document.getElementById(`list-${col}`).innerHTML = ''; });

    const filteredTasks = appState.kanbanTasks.filter(task => {
        const query = appState.searchQuery.toLowerCase();
        return task.title.toLowerCase().includes(query) || task.desc.toLowerCase().includes(query);
    });

    filteredTasks.forEach(task => {
        const container = document.getElementById(`list-${task.column}`);
        if (!container) return;
        
        let priorityBadge = task.priority === 'high' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700';
        
        const cardHTML = `
            <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-400 transition" draggable="true" data-id="${task.id}">
                <span class="text-[9px] font-bold px-2 py-0.5 rounded-md ${priorityBadge}">${task.priority.toUpperCase()}</span>
                <h4 class="font-bold text-slate-800 text-xs mt-2 leading-relaxed">${task.title}</h4>
                <p class="text-[11px] text-slate-400 mt-1 leading-normal">${task.desc}</p>
                <div class="border-t mt-3 pt-2 text-[10px] text-slate-400 flex justify-between">
                    <span><i class="fa-solid fa-calendar-days ml-1"></i> ${task.date}</span>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });

    updateKanbanCounters();
    setupDragAndDrop();
}

function updateKanbanCounters() {
    ['backlog', 'inprogress', 'done'].forEach(col => {
        const count = appState.kanbanTasks.filter(t => t.column === col).length;
        const el = document.getElementById(`c-${col}`);
        if (el) el.textContent = count;
    });
}

let activeDraggedTaskId = null;
function setupDragAndDrop() {
    const cards = document.querySelectorAll('[data-id]');
    const columns = document.querySelectorAll('[data-column-id]');

    cards.forEach(card => {
        card.addEventListener('dragstart', () => {
            activeDraggedTaskId = card.getAttribute('data-id');
            setTimeout(() => card.classList.add('task-card-dragging'), 0);
        });
        card.addEventListener('dragend', () => {
            card.classList.remove('task-card-dragging');
            activeDraggedTaskId = null;
        });
    });

    columns.forEach(col => {
        col.addEventListener('dragover', (e) => e.preventDefault());
        col.addEventListener('dragenter', () => col.classList.add('column-drag-over'));
        col.addEventListener('dragleave', () => col.classList.remove('column-drag-over'));
        col.addEventListener('drop', () => {
            col.classList.remove('column-drag-over');
            const targetCol = col.getAttribute('data-column-id');
            const task = appState.kanbanTasks.find(t => t.id === activeDraggedTaskId);
            if (task && task.column !== targetCol) {
                task.column = targetCol;
                renderKanbanCards();
            }
        });
    });
}

function renderMarketingData() {
    const tbody = document.getElementById('marketing-table-body');
    if (!tbody) return;
    tbody.innerHTML = appState.marketingCampaigns.map(c => `
        <tr class="hover:bg-slate-50 transition text-slate-700">
            <td class="p-4 font-bold text-slate-900">${c.name}</td>
            <td class="p-4">${c.platform}</td>
            <td class="p-4 font-mono font-semibold">${c.budget}</td>
            <td class="p-4"><span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${c.status === 'نشط' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${c.status}</span></td>
            <td class="p-4 text-indigo-600 font-semibold">${c.leads}</td>
        </tr>
    `).join('');
}

function updateGlobalHeaderButton() {
    const btn = document.getElementById('global-action-btn');
    const txt = document.getElementById('global-btn-text');
    if (appState.currentView === 'kanban') {
        txt.textContent = "مهمة جديدة";
        btn.onclick = () => toggleModalState(true);
        btn.style.display = 'flex';
    } else if (appState.currentView === 'marketing') {
        txt.textContent = "إطلاق حملة";
        btn.onclick = () => {
            const name = prompt('أدخل اسم الحملة الإعلانية الجديدة:');
            if(name) {
                appState.marketingCampaigns.push({ id: 'c'+Date.now(), name, platform: 'Meta Ads', budget: '$500', status: 'نشط', leads: 'جاري الجمع...' });
                renderMarketingData();
            }
        };
        btn.style.display = 'flex';
    } else {
        btn.style.display = 'none';
    }
}

function toggleModalState(show) {
    const modal = document.getElementById('task-creation-modal');
    if (show) {
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('opacity-100'), 10);
    } else {
        modal.classList.remove('opacity-100');
        setTimeout(() => modal.style.display = 'none', 300);
    }
}

// مستمعات الأحداث العالمية
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-link').forEach(button => {
        button.addEventListener('click', () => {
            switchView(button.getAttribute('data-view'));
        });
    });

    document.getElementById('global-search-input').addEventListener('input', (e) => {
        appState.searchQuery = e.target.value;
        if (appState.currentView === 'kanban') renderKanbanCards();
    });

    document.getElementById('task-form').addEventListener('submit', (e) => {
        e.preventDefault();
        appState.kanbanTasks.push({
            id: 't-' + Date.now(),
            title: document.getElementById('input-title').value.trim(),
            desc: document.getElementById('input-desc').value.trim(),
            priority: document.getElementById('input-priority').value,
            date: document.getElementById('input-date').value,
            column: 'backlog'
        });
        document.getElementById('task-form').reset();
        toggleModalState(false);
        renderKanbanCards();
    });

    // مستمع لإغلاق السايدبار عند الضغط على الخلفية المعتمة في الجوال
    document.getElementById('sidebar-overlay').addEventListener('click', () => toggleMobileSidebar(false));

    // تشغيل لوحة التحكم فوراً عند التحميل الأول
    switchView('dashboard');
});