/**
 * Student Mark Management System - Frontend Application Logic
 * Built with vanilla JavaScript & Fetch API
 */

// API Base Endpoints
const API_BASE = '/api/v1/marks';

// Application State
const appState = {
    students: [],
    subjects: [],
    currentDeleteId: null,
    activeSection: 'dashboardSection'
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

/**
 * Initialize Application Components & Event Listeners
 */
function initApp() {
    setupNavigation();
    setupSidebarToggle();
    setupFormValidationAndEvents();
    setupFilterEvents();
    setupReportsEvents();
    setDefaultExamDate();

    // Initial Data Fetch
    refreshAllData();
}

/**
 * Refresh all dashboard statistics, subjects, and student lists
 */
async function refreshAllData() {
    await fetchDistinctSubjects();
    await fetchDashboardStats();
    await loadStudentsTable();
}

/**
 * Set default exam date in add form to today's date
 */
function setDefaultExamDate() {
    const today = new Date().toISOString().split('T')[0];
    const addDateInput = document.getElementById('addExamDate');
    if (addDateInput) {
        addDateInput.value = today;
    }
}

/* ==========================================================================
   Navigation & UI Section Toggling
   ========================================================================== */
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link-custom[data-section]');
    const pageTitle = document.getElementById('pageTitle');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute('data-section');
            showSection(targetSection);

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Close mobile sidebar if open
            closeMobileSidebar();
        });
    });

    // Quick add button in top nav
    const btnQuickAdd = document.getElementById('btnQuickAdd');
    if (btnQuickAdd) {
        btnQuickAdd.addEventListener('click', () => {
            showSection('addSection');
            setActiveNavLink('addSection');
        });
    }

    // Go to Manage button on Dashboard
    const btnGoToManage = document.getElementById('btnGoToManage');
    if (btnGoToManage) {
        btnGoToManage.addEventListener('click', () => {
            showSection('manageSection');
            setActiveNavLink('manageSection');
        });
    }

    // Add Student button on table
    const btnOpenAddForm = document.getElementById('btnOpenAddForm');
    if (btnOpenAddForm) {
        btnOpenAddForm.addEventListener('click', () => {
            showSection('addSection');
            setActiveNavLink('addSection');
        });
    }
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.add('d-none'));

    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('d-none');
        appState.activeSection = sectionId;
    }

    // Update Top Title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        switch (sectionId) {
            case 'dashboardSection':
                pageTitle.textContent = 'Dashboard Overview';
                break;
            case 'manageSection':
                pageTitle.textContent = 'Manage Student Marks';
                break;
            case 'addSection':
                pageTitle.textContent = 'Add Student Marks';
                break;
            case 'reportsSection':
                pageTitle.textContent = 'Reports & Analytics';
                break;
        }
    }
}

function setActiveNavLink(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link-custom[data-section]');
    navLinks.forEach(link => {
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function setupSidebarToggle() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                sidebar.classList.toggle('show');
                if (overlay) overlay.classList.toggle('show');
            } else {
                sidebar.classList.toggle('collapsed');
            }
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMobileSidebar);
    }
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('show');
    if (overlay) overlay.classList.remove('show');
}

/* ==========================================================================
   Grading & Badge Utilities
   ========================================================================== */
function calculateResult(marks) {
    if (marks === null || marks === undefined || marks === '') return 'N/A';
    const m = Number(marks);
    if (m >= 75) return 'Distinction';
    if (m >= 60) return 'First Class';
    if (m >= 35) return 'Pass';
    return 'Fail';
}

function getResultBadgeHTML(result) {
    switch (result) {
        case 'Distinction':
            return `<span class="badge-result badge-distinction"><i class="bi bi-award-fill"></i> Distinction</span>`;
        case 'First Class':
            return `<span class="badge-result badge-firstclass"><i class="bi bi-star-fill"></i> First Class</span>`;
        case 'Pass':
            return `<span class="badge-result badge-pass"><i class="bi bi-check-circle-fill"></i> Pass</span>`;
        case 'Fail':
            return `<span class="badge-result badge-fail"><i class="bi bi-x-circle-fill"></i> Fail</span>`;
        default:
            return `<span class="badge bg-secondary">${result || 'N/A'}</span>`;
    }
}

function getMarkColorClass(marks) {
    if (marks >= 75) return 'bg-success';
    if (marks >= 60) return 'bg-primary';
    if (marks >= 35) return 'bg-warning';
    return 'bg-danger';
}

/* ==========================================================================
   Dashboard Metrics & Statistics API
   ========================================================================== */
async function fetchDashboardStats() {
    try {
        const response = await fetch(`${API_BASE}/stats`);
        if (!response.ok) throw new Error('Failed to fetch statistics');
        const stats = await response.json();

        // Cards Update
        document.getElementById('cardTotalStudents').textContent = stats.totalStudents || 0;
        document.getElementById('cardTotalSubjects').textContent = stats.totalSubjects || 0;
        document.getElementById('cardAverageMarks').textContent = (stats.averageMarks || 0) + '%';
        document.getElementById('cardTopScorerName').textContent = stats.topScorerName || 'None';
        document.getElementById('cardTopScorerScore').textContent = (stats.topScorerMarks || 0) + ' Marks';
        document.getElementById('cardTopScorerSubject').textContent = stats.topScorerSubject && stats.topScorerSubject !== 'N/A' ? `in ${stats.topScorerSubject}` : '';

        // Classification Breakdown
        const distinction = stats.distinctionCount || 0;
        const firstClass = stats.firstClassCount || 0;
        const pass = stats.passCount || 0;
        const fail = stats.failCount || 0;
        const total = stats.totalStudents || 0;

        document.getElementById('countDistinction').textContent = distinction;
        document.getElementById('countFirstClass').textContent = firstClass;
        document.getElementById('countPass').textContent = pass;
        document.getElementById('countFail').textContent = fail;

        // Progress bar calculation
        if (total > 0) {
            const distPct = Math.round((distinction / total) * 100);
            const firstPct = Math.round((firstClass / total) * 100);
            const passPct = Math.round((pass / total) * 100);
            const failPct = 100 - (distPct + firstPct + passPct);
            const passRate = Math.round(((total - fail) / total) * 100);

            document.getElementById('barDistinction').style.width = `${distPct}%`;
            document.getElementById('barFirstClass').style.width = `${firstPct}%`;
            document.getElementById('barPass').style.width = `${passPct}%`;
            document.getElementById('barFail').style.width = `${Math.max(0, failPct)}%`;
            document.getElementById('passRatePercent').textContent = `Pass Rate: ${passRate}%`;
        } else {
            document.getElementById('barDistinction').style.width = '0%';
            document.getElementById('barFirstClass').style.width = '0%';
            document.getElementById('barPass').style.width = '0%';
            document.getElementById('barFail').style.width = '0%';
            document.getElementById('passRatePercent').textContent = 'Pass Rate: 0%';
        }
    } catch (err) {
        console.error('Error fetching dashboard stats:', err);
        showToast('Error loading dashboard statistics', 'error');
    }
}

/* ==========================================================================
   Subjects API
   ========================================================================== */
async function fetchDistinctSubjects() {
    try {
        const response = await fetch(`${API_BASE}/subjects`);
        if (!response.ok) throw new Error('Failed to fetch subjects');
        const subjects = await response.json();
        appState.subjects = subjects;

        // Update Manage Filter Dropdown
        const filterSubject = document.getElementById('filterSubject');
        if (filterSubject) {
            const currentVal = filterSubject.value;
            filterSubject.innerHTML = '<option value="">All Subjects</option>';
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                filterSubject.appendChild(opt);
            });
            filterSubject.value = currentVal;
        }

        // Update Reports Subject Dropdown
        const reportSubjectSelect = document.getElementById('reportSubjectSelect');
        if (reportSubjectSelect) {
            reportSubjectSelect.innerHTML = '<option value="">Choose a subject...</option>';
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                reportSubjectSelect.appendChild(opt);
            });
        }

        // Update Add Form subject dropdown. Keep the special Others option last.
        const addSubjectSelect = document.getElementById('addSubject');
        if (addSubjectSelect) {
            const currentVal = addSubjectSelect.value;
            addSubjectSelect.innerHTML = '<option value="">Choose a subject...</option>';
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                addSubjectSelect.appendChild(opt);
            });
            const otherOption = document.createElement('option');
            otherOption.value = '__OTHER__';
            otherOption.textContent = 'Others';
            addSubjectSelect.appendChild(otherOption);
            addSubjectSelect.value = subjects.includes(currentVal) ? currentVal : '';
        }
    } catch (err) {
        console.error('Error fetching subjects:', err);
    }
}

/* ==========================================================================
   Manage Students Table & Filtering
   ========================================================================== */
async function loadStudentsTable() {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody) return;

    // Show loading state
    tableBody.innerHTML = `
        <tr>
            <td colspan="7" class="text-center py-4 text-muted">
                <div class="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                Loading student records...
            </td>
        </tr>
    `;

    try {
        // Read active filters
        const nameFilter = document.getElementById('filterStudentName')?.value.trim() || '';
        const subjectFilter = document.getElementById('filterSubject')?.value.trim() || '';
        const minMarksFilter = document.getElementById('filterMinMarks')?.value.trim() || '';
        const topLimitFilter = document.getElementById('filterTopLimit')?.value.trim() || '';

        let url = API_BASE;

        // Backend endpoint routing based on filters
        if (topLimitFilter) {
            url = `${API_BASE}/reports/top?limit=${encodeURIComponent(topLimitFilter)}`;
        } else if (subjectFilter && !nameFilter && !minMarksFilter) {
            url = `${API_BASE}/reports/subject?subject=${encodeURIComponent(subjectFilter)}`;
        } else if (minMarksFilter && !nameFilter && !subjectFilter) {
            url = `${API_BASE}/reports/threshold?minMarks=${encodeURIComponent(minMarksFilter)}`;
        } else if (nameFilter && !subjectFilter && !minMarksFilter) {
            url = `${API_BASE}?search=${encodeURIComponent(nameFilter)}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to retrieve student records');
        let records = await response.json();

        // Apply secondary client-side filters if multiple combined
        if (nameFilter) {
            records = records.filter(r => r.studentName.toLowerCase().includes(nameFilter.toLowerCase()));
        }
        if (subjectFilter) {
            records = records.filter(r => r.subject.toLowerCase() === subjectFilter.toLowerCase());
        }
        if (minMarksFilter) {
            const min = parseInt(minMarksFilter, 10);
            if (!isNaN(min)) {
                records = records.filter(r => r.marks >= min);
            }
        }

        appState.students = records;
        renderStudentsTable(records);
    } catch (err) {
        console.error('Error loading students table:', err);
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4 text-danger">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i> Error loading records. Please verify server connection.
                </td>
            </tr>
        `;
        showToast('Failed to load student records', 'error');
    }
}

function renderStudentsTable(records) {
    const tableBody = document.getElementById('studentsTableBody');
    const badgeRecordCount = document.getElementById('badgeRecordCount');
    const tableSummaryText = document.getElementById('tableSummaryText');

    if (badgeRecordCount) badgeRecordCount.textContent = `${records.length} records`;
    if (tableSummaryText) tableSummaryText.textContent = `Displaying ${records.length} student examination records`;

    if (records.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-5">
                    <div class="text-muted">
                        <i class="bi bi-folder-x fs-1 d-block mb-2 text-secondary opacity-50"></i>
                        <h6 class="fw-bold mb-1">No student marks found</h6>
                        <p class="small text-muted mb-0">Try adjusting your filters or click "Add Student" to create a new entry.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    let rowsHTML = '';
    records.forEach(item => {
        const initial = item.studentName ? item.studentName.charAt(0).toUpperCase() : '?';
        const resultText = item.result || calculateResult(item.marks);
        const resultBadge = getResultBadgeHTML(resultText);
        const barColor = getMarkColorClass(item.marks);

        rowsHTML += `
            <tr>
                <td><span class="fw-bold text-secondary">#${item.id}</span></td>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="avatar-initial">${initial}</div>
                        <div>
                            <div class="fw-semibold text-dark">${escapeHtml(item.studentName)}</div>
                            <small class="text-muted">ID: ${item.id}</small>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge bg-light text-dark border px-2 py-1">${escapeHtml(item.subject)}</span>
                </td>
                <td>
                    <div class="mark-progress-wrapper">
                        <span class="fw-bold text-dark" style="width: 32px;">${item.marks}</span>
                        <div class="progress-mark">
                            <div class="progress-mark-bar ${barColor}" style="width: ${item.marks}%"></div>
                        </div>
                        <span class="small text-muted">/100</span>
                    </div>
                </td>
                <td>
                    <span class="text-secondary small">
                        <i class="bi bi-calendar3 me-1"></i>${item.examDate || 'N/A'}
                    </span>
                </td>
                <td>${resultBadge}</td>
                <td class="text-end">
                    <button class="btn-action btn-action-edit me-1" title="Edit Student" onclick="openEditModal(${item.id})">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn-action btn-action-delete" title="Delete Student" onclick="openDeleteModal(${item.id}, '${escapeHtml(item.studentName)}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    tableBody.innerHTML = rowsHTML;
}

function setupFilterEvents() {
    const filterName = document.getElementById('filterStudentName');
    const filterSubject = document.getElementById('filterSubject');
    const filterMinMarks = document.getElementById('filterMinMarks');
    const filterTopLimit = document.getElementById('filterTopLimit');
    const btnClearFilters = document.getElementById('btnClearFilters');
    const btnRefreshTable = document.getElementById('btnRefreshTable');
    const btnRefreshDashboard = document.getElementById('btnRefreshDashboard');

    // Debounced name filter
    let debounceTimer;
    if (filterName) {
        filterName.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                loadStudentsTable();
            }, 300);
        });
    }

    if (filterSubject) {
        filterSubject.addEventListener('change', () => loadStudentsTable());
    }

    if (filterMinMarks) {
        filterMinMarks.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                loadStudentsTable();
            }, 350);
        });
    }

    if (filterTopLimit) {
        filterTopLimit.addEventListener('change', () => loadStudentsTable());
    }

    if (btnClearFilters) {
        btnClearFilters.addEventListener('click', () => {
            if (filterName) filterName.value = '';
            if (filterSubject) filterSubject.value = '';
            if (filterMinMarks) filterMinMarks.value = '';
            if (filterTopLimit) filterTopLimit.value = '';
            loadStudentsTable();
        });
    }

    if (btnRefreshTable) {
        btnRefreshTable.addEventListener('click', () => {
            loadStudentsTable();
            showToast('Table refreshed', 'info');
        });
    }

    if (btnRefreshDashboard) {
        btnRefreshDashboard.addEventListener('click', async () => {
            await fetchDashboardStats();
            showToast('Dashboard stats updated', 'info');
        });
    }
}

/* ==========================================================================
   Add Student Marks Form Handling
   ========================================================================== */
function setupFormValidationAndEvents() {
    const addForm = document.getElementById('addMarkForm');
    const addMarksInput = document.getElementById('addMarks');
    const addMarksPreview = document.getElementById('addMarksPreviewBadge');
    const addSubjectSelect = document.getElementById('addSubject');
    const otherSubjectWrap = document.getElementById('otherSubjectWrap');
    const otherSubjectInput = document.getElementById('addOtherSubject');

    // Show a text field only when the user selects Others.
    if (addSubjectSelect && otherSubjectWrap) {
        addSubjectSelect.addEventListener('change', () => {
            const isOther = addSubjectSelect.value === '__OTHER__';
            otherSubjectWrap.classList.toggle('d-none', !isOther);
            if (otherSubjectInput) {
                otherSubjectInput.required = isOther;
                if (!isOther) {
                    otherSubjectInput.value = '';
                    otherSubjectInput.classList.remove('is-invalid');
                }
            }
            addSubjectSelect.classList.remove('is-invalid');
        });
    }

    // Live Result Preview while typing marks
    if (addMarksInput && addMarksPreview) {
        addMarksInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val !== '' && !isNaN(val)) {
                const mark = Number(val);
                if (mark >= 0 && mark <= 100) {
                    const res = calculateResult(mark);
                    addMarksPreview.className = `badge-result badge-${res.toLowerCase().replace(' ', '')}`;
                    addMarksPreview.innerHTML = `${getResultBadgeHTML(res)}`;
                    addMarksPreview.classList.remove('d-none');
                } else {
                    addMarksPreview.classList.add('d-none');
                }
            } else {
                addMarksPreview.classList.add('d-none');
            }
        });
    }

    if (addForm) {
        addForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('addStudentName').value.trim();
            const selectedSubject = document.getElementById('addSubject').value;
            const subject = selectedSubject === '__OTHER__'
                ? (document.getElementById('addOtherSubject').value || '').trim()
                : selectedSubject.trim();
            const marksStr = document.getElementById('addMarks').value.trim();
            const examDate = document.getElementById('addExamDate').value;

            // Basic validation
            let isValid = true;
            if (!name) {
                document.getElementById('addStudentName').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('addStudentName').classList.remove('is-invalid');
            }

            const subjectSelect = document.getElementById('addSubject');
            const otherSubject = document.getElementById('addOtherSubject');
            const isOtherSubject = selectedSubject === '__OTHER__';
            if (!selectedSubject || (isOtherSubject && !subject)) {
                if (isOtherSubject) {
                    otherSubject.classList.add('is-invalid');
                    subjectSelect.classList.remove('is-invalid');
                } else {
                    subjectSelect.classList.add('is-invalid');
                }
                isValid = false;
            } else {
                subjectSelect.classList.remove('is-invalid');
                otherSubject.classList.remove('is-invalid');
            }

            const marks = parseInt(marksStr, 10);
            if (isNaN(marks) || marks < 0 || marks > 100) {
                document.getElementById('addMarks').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('addMarks').classList.remove('is-invalid');
            }

            if (!examDate) {
                document.getElementById('addExamDate').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('addExamDate').classList.remove('is-invalid');
            }

            if (!isValid) return;

            const submitBtn = document.getElementById('btnSubmitAdd');
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Saving...`;

            try {
                const payload = {
                    studentName: name,
                    subject: subject,
                    marks: marks,
                    examDate: examDate
                };

                const response = await fetch(API_BASE, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errData = await response.json();
                    throw new Error(errData.message || 'Failed to save student record');
                }

                const savedRecord = await response.json();
                showToast(`Student "${savedRecord.studentName}" added successfully!`, 'success');

                // Reset form
                addForm.reset();
                if (otherSubjectWrap) otherSubjectWrap.classList.add('d-none');
                if (otherSubjectInput) {
                    otherSubjectInput.required = false;
                    otherSubjectInput.classList.remove('is-invalid');
                }
                setDefaultExamDate();
                if (addMarksPreview) addMarksPreview.classList.add('d-none');

                // Refresh app state
                await refreshAllData();

                // Redirect to Manage Students view
                showSection('manageSection');
                setActiveNavLink('manageSection');
            } catch (err) {
                console.error('Error adding student mark:', err);
                showToast(err.message || 'Error creating record', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<i class="bi bi-save2-fill me-1"></i> Save Student`;
            }
        });
    }

    // Reset button event
    const btnResetAdd = document.getElementById('btnResetAddForm');
    if (btnResetAdd) {
        btnResetAdd.addEventListener('click', () => {
            const inputs = addForm.querySelectorAll('.form-control');
            inputs.forEach(i => i.classList.remove('is-invalid'));
            if (otherSubjectWrap) otherSubjectWrap.classList.add('d-none');
            if (otherSubjectInput) {
                otherSubjectInput.required = false;
                otherSubjectInput.value = '';
            }
            if (addMarksPreview) addMarksPreview.classList.add('d-none');
            setTimeout(setDefaultExamDate, 10);
        });
    }

    // Edit modal live badge preview
    const editMarksInput = document.getElementById('editMarks');
    const editMarksPreview = document.getElementById('editMarksPreviewBadge');
    if (editMarksInput && editMarksPreview) {
        editMarksInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val !== '' && !isNaN(val)) {
                const mark = Number(val);
                if (mark >= 0 && mark <= 100) {
                    const res = calculateResult(mark);
                    editMarksPreview.className = `badge-result badge-${res.toLowerCase().replace(' ', '')}`;
                    editMarksPreview.innerHTML = `${getResultBadgeHTML(res)}`;
                }
            }
        });
    }

    // Edit Form Submit
    const editForm = document.getElementById('editStudentForm');
    if (editForm) {
        editForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const id = document.getElementById('editStudentId').value;
            const name = document.getElementById('editStudentName').value.trim();
            const subject = document.getElementById('editSubject').value.trim();
            const marks = parseInt(document.getElementById('editMarks').value, 10);
            const examDate = document.getElementById('editExamDate').value;

            if (!name || !subject || isNaN(marks) || marks < 0 || marks > 100 || !examDate) {
                showToast('Please fill all required fields properly', 'error');
                return;
            }

            const btnSaveEdit = document.getElementById('btnSaveEdit');
            btnSaveEdit.disabled = true;
            btnSaveEdit.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> Updating...`;

            try {
                const payload = {
                    id: Number(id),
                    studentName: name,
                    subject: subject,
                    marks: marks,
                    examDate: examDate
                };

                const response = await fetch(`${API_BASE}/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errData = await response.json();
                    throw new Error(errData.message || 'Failed to update student');
                }

                // Close modal
                const modalEl = document.getElementById('editStudentModal');
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                if (modalInstance) modalInstance.hide();

                showToast(`Student #${id} updated successfully!`, 'success');
                await refreshAllData();
            } catch (err) {
                console.error('Error updating student mark:', err);
                showToast(err.message || 'Error updating student', 'error');
            } finally {
                btnSaveEdit.disabled = false;
                btnSaveEdit.innerHTML = `<i class="bi bi-check-lg me-1"></i> Update Record`;
            }
        });
    }

    // Delete Confirmation Button
    const btnConfirmDelete = document.getElementById('btnConfirmDelete');
    if (btnConfirmDelete) {
        btnConfirmDelete.addEventListener('click', async () => {
            if (!appState.currentDeleteId) return;

            btnConfirmDelete.disabled = true;
            btnConfirmDelete.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> Deleting...`;

            try {
                const response = await fetch(`${API_BASE}/${appState.currentDeleteId}`, {
                    method: 'DELETE'
                });

                if (!response.ok && response.status !== 204) {
                    throw new Error('Failed to delete student');
                }

                // Close modal
                const modalEl = document.getElementById('deleteConfirmModal');
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                if (modalInstance) modalInstance.hide();

                showToast(`Student #${appState.currentDeleteId} deleted successfully!`, 'success');
                appState.currentDeleteId = null;
                await refreshAllData();
            } catch (err) {
                console.error('Error deleting student:', err);
                showToast('Error deleting student record', 'error');
            } finally {
                btnConfirmDelete.disabled = false;
                btnConfirmDelete.innerHTML = `<i class="bi bi-trash-fill me-1"></i> Delete`;
            }
        });
    }
}

/* ==========================================================================
   Modals Control (Edit / Delete)
   ========================================================================== */
window.openEditModal = async function(id) {
    try {
        const response = await fetch(`${API_BASE}/${id}`);
        if (!response.ok) throw new Error('Student not found');
        const data = await response.json();

        document.getElementById('editStudentId').value = data.id;
        document.getElementById('editStudentIdDisplay').value = `#${data.id}`;
        document.getElementById('editStudentName').value = data.studentName;
        document.getElementById('editSubject').value = data.subject;
        document.getElementById('editMarks').value = data.marks;
        document.getElementById('editExamDate').value = data.examDate;

        const res = calculateResult(data.marks);
        const preview = document.getElementById('editMarksPreviewBadge');
        if (preview) {
            preview.className = `badge-result badge-${res.toLowerCase().replace(' ', '')}`;
            preview.innerHTML = `${getResultBadgeHTML(res)}`;
        }

        const modalEl = document.getElementById('editStudentModal');
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    } catch (err) {
        console.error('Error opening edit modal:', err);
        showToast('Error retrieving student record for edit', 'error');
    }
};

window.openDeleteModal = function(id, name) {
    appState.currentDeleteId = id;
    document.getElementById('deleteStudentIdText').textContent = id;
    document.getElementById('deleteStudentNameText').textContent = name;

    const modalEl = document.getElementById('deleteConfirmModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
};

/* ==========================================================================
   Reports & Analytics
   ========================================================================== */
function setupReportsEvents() {
    // 1. Threshold Report
    const btnRunThreshold = document.getElementById('btnRunThresholdReport');
    if (btnRunThreshold) {
        btnRunThreshold.addEventListener('click', () => runThresholdReport());
    }

    // 2. Subject-Wise Report
    const btnRunSubject = document.getElementById('btnRunSubjectReport');
    if (btnRunSubject) {
        btnRunSubject.addEventListener('click', () => runSubjectReport());
    }

    // 3. Top Scorers Report
    const btnRunTop = document.getElementById('btnRunTopReport');
    if (btnRunTop) {
        btnRunTop.addEventListener('click', () => runTopReport());
    }

    // Auto-run active report on tab click
    const reportTabs = document.querySelectorAll('#reportTabs button');
    reportTabs.forEach(tab => {
        tab.addEventListener('shown.bs.tab', (e) => {
            const targetId = e.target.getAttribute('data-bs-target');
            if (targetId === '#panel-threshold') {
                runThresholdReport();
            } else if (targetId === '#panel-subject') {
                runSubjectReport();
            } else if (targetId === '#panel-top') {
                runTopReport();
            }
        });
    });
}

// 1. Threshold Report Implementation
async function runThresholdReport() {
    const input = document.getElementById('reportMinMarksInput');
    const minMarks = input ? (input.value || 0) : 0;
    const tbody = document.getElementById('reportThresholdTableBody');
    if (!tbody) return;

    tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted"><div class="spinner-border spinner-border-sm text-primary me-2"></div>Generating report...</td></tr>`;

    try {
        const response = await fetch(`${API_BASE}/reports/threshold?minMarks=${encodeURIComponent(minMarks)}`);
        if (!response.ok) throw new Error('Failed to fetch threshold report');
        const data = await response.json();

        if (data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No students scored &ge; ${minMarks} marks.</td></tr>`;
            return;
        }

        let html = '';
        data.forEach(item => {
            const resultText = item.result || calculateResult(item.marks);
            html += `
                <tr>
                    <td><span class="fw-bold text-secondary">#${item.id}</span></td>
                    <td class="fw-semibold text-dark">${escapeHtml(item.studentName)}</td>
                    <td><span class="badge bg-light text-dark border">${escapeHtml(item.subject)}</span></td>
                    <td><strong class="text-primary">${item.marks}</strong> / 100</td>
                    <td><span class="small text-muted">${item.examDate}</span></td>
                    <td>${getResultBadgeHTML(resultText)}</td>
                </tr>
            `;
        });
        tbody.innerHTML = html;
        showToast(`Threshold report loaded (${data.length} students)`, 'info');
    } catch (err) {
        console.error('Threshold report error:', err);
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger py-4">Error loading threshold report</td></tr>`;
    }
}

// 2. Subject Report Implementation
async function runSubjectReport() {
    const select = document.getElementById('reportSubjectSelect');
    let subject = select ? select.value : '';
    const tbody = document.getElementById('reportSubjectTableBody');
    const statsContainer = document.getElementById('subjectStatsContainer');
    if (!tbody) return;

    if (!subject) {
        // Default to first subject if available
        if (appState.subjects && appState.subjects.length > 0) {
            subject = appState.subjects[0];
            if (select) select.value = subject;
        } else {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">Please select a subject to generate report.</td></tr>`;
            return;
        }
    }

    tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted"><div class="spinner-border spinner-border-sm text-primary me-2"></div>Generating subject report...</td></tr>`;

    try {
        const response = await fetch(`${API_BASE}/reports/subject?subject=${encodeURIComponent(subject)}`);
        if (!response.ok) throw new Error('Failed to fetch subject report');
        const data = await response.json();

        if (data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No records found for subject "${escapeHtml(subject)}".</td></tr>`;
            if (statsContainer) statsContainer.classList.add('d-none');
            return;
        }

        // Calculate subject stats
        const count = data.length;
        const totalMarks = data.reduce((acc, cur) => acc + cur.marks, 0);
        const avg = Math.round((totalMarks / count) * 10) / 10;
        const max = Math.max(...data.map(d => d.marks));

        document.getElementById('subEnrolledCount').textContent = count;
        document.getElementById('subAverageScore').textContent = `${avg}%`;
        document.getElementById('subHighestScore').textContent = `${max} Marks`;
        if (statsContainer) statsContainer.classList.remove('d-none');

        let html = '';
        data.forEach(item => {
            const resultText = item.result || calculateResult(item.marks);
            html += `
                <tr>
                    <td><span class="fw-bold text-secondary">#${item.id}</span></td>
                    <td class="fw-semibold text-dark">${escapeHtml(item.studentName)}</td>
                    <td><span class="badge bg-light text-dark border">${escapeHtml(item.subject)}</span></td>
                    <td><strong class="text-primary">${item.marks}</strong> / 100</td>
                    <td><span class="small text-muted">${item.examDate}</span></td>
                    <td>${getResultBadgeHTML(resultText)}</td>
                </tr>
            `;
        });
        tbody.innerHTML = html;
        showToast(`Subject report loaded for "${subject}"`, 'info');
    } catch (err) {
        console.error('Subject report error:', err);
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger py-4">Error loading subject report</td></tr>`;
    }
}

// 3. Top Scorers Report Implementation
async function runTopReport() {
    const select = document.getElementById('reportTopLimitSelect');
    const limit = select ? (select.value || 5) : 5;
    const tbody = document.getElementById('reportTopTableBody');
    const podiumRow = document.getElementById('podiumRow');
    if (!tbody) return;

    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted"><div class="spinner-border spinner-border-sm text-primary me-2"></div>Generating leaderboard...</td></tr>`;

    try {
        const response = await fetch(`${API_BASE}/reports/top?limit=${encodeURIComponent(limit)}`);
        if (!response.ok) throw new Error('Failed to fetch top scorers');
        const data = await response.json();

        if (data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">No student data available.</td></tr>`;
            if (podiumRow) podiumRow.innerHTML = '';
            return;
        }

        // Render Top 3 Podium Cards
        if (podiumRow) {
            let podiumHTML = '';
            const top3 = data.slice(0, 3);
            const rankClasses = ['rank-1', 'rank-2', 'rank-3'];
            const medals = ['🥇 Gold', '🥈 Silver', '🥉 Bronze'];

            top3.forEach((item, idx) => {
                podiumHTML += `
                    <div class="col-12 col-md-4">
                        <div class="podium-card ${rankClasses[idx]}">
                            <div class="rank-badge">${idx + 1}</div>
                            <span class="badge bg-dark-subtle text-dark mb-2">${medals[idx]}</span>
                            <h5 class="fw-bold mb-1 text-dark">${escapeHtml(item.studentName)}</h5>
                            <div class="text-muted small mb-2">${escapeHtml(item.subject)}</div>
                            <div class="h3 fw-bold text-primary mb-0">${item.marks} <span class="fs-6 text-muted">/100</span></div>
                            <div class="mt-2">${getResultBadgeHTML(item.result || calculateResult(item.marks))}</div>
                        </div>
                    </div>
                `;
            });
            podiumRow.innerHTML = podiumHTML;
        }

        // Render Table
        let tableHTML = '';
        data.forEach((item, index) => {
            const rank = index + 1;
            const rankBadge = rank === 1 ? '<span class="badge bg-warning text-dark">#1</span>' :
                             rank === 2 ? '<span class="badge bg-secondary text-white">#2</span>' :
                             rank === 3 ? '<span class="badge bg-danger-subtle text-danger border">#3</span>' :
                             `<span class="text-muted fw-bold">#${rank}</span>`;

            tableHTML += `
                <tr>
                    <td>${rankBadge}</td>
                    <td><span class="fw-bold text-secondary">#${item.id}</span></td>
                    <td class="fw-semibold text-dark">${escapeHtml(item.studentName)}</td>
                    <td><span class="badge bg-light text-dark border">${escapeHtml(item.subject)}</span></td>
                    <td><strong class="text-primary">${item.marks}</strong> / 100</td>
                    <td><span class="small text-muted">${item.examDate}</span></td>
                    <td>${getResultBadgeHTML(item.result || calculateResult(item.marks))}</td>
                </tr>
            `;
        });
        tbody.innerHTML = tableHTML;
        showToast(`Top ${data.length} scorers leaderboard generated`, 'info');
    } catch (err) {
        console.error('Top report error:', err);
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-danger py-4">Error loading top scorers</td></tr>`;
    }
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;

    let icon = 'bi-info-circle-fill';
    if (type === 'success') icon = 'bi-check-circle-fill';
    if (type === 'error') icon = 'bi-exclamation-triangle-fill';

    toast.innerHTML = `
        <i class="bi ${icon} fs-5"></i>
        <div class="flex-grow-1">${escapeHtml(message)}</div>
        <button type="button" class="btn-close btn-close-white btn-sm" aria-label="Close"></button>
    `;

    const closeBtn = toast.querySelector('.btn-close');
    closeBtn.addEventListener('click', () => {
        toast.remove();
    });

    container.appendChild(toast);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

/* ==========================================================================
   Utilities
   ========================================================================== */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
