import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { recoverFromAssetLoadFailure } from '@/utils/runtimeNoiseFilter'

const routes = [
    // Guest
    {
        path: '/login',
        name: 'login',
        component: () => import('@/views/auth/LoginView.vue'),
        meta: { guest: true, layout: 'guest' },
    },

    // Authenticated - App layout
    {
        path: '/',
        redirect: '/dashboard',
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue'),
        meta: { auth: true },
    },

    // Forum interne
    {
        path: '/forum',
        name: 'forum.index',
        component: () => import('@/views/forum/ForumView.vue'),
        meta: { auth: true },
    },
    {
        path: '/aide/faq',
        name: 'help.faq',
        component: () => import('@/views/help/HelpCenterView.vue'),
        meta: { auth: true },
    },
    {
        path: '/a-propos',
        name: 'about',
        component: () => import('@/views/AboutView.vue'),
        meta: { auth: true },
    },
    {
        path: '/support-technique/:id?',
        name: 'technical-support',
        component: () => import('@/views/support/TechnicalSupportView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },

    // Profile
    {
        path: '/profile',
        name: 'profile.show',
        component: () => import('@/views/profile/ProfileView.vue'),
        meta: { auth: true },
    },
    {
        path: '/carnet-adresses',
        name: 'address-book.index',
        component: () => import('@/views/AddressBookView.vue'),
        meta: { auth: true },
    },
    {
        path: '/profile/edit',
        name: 'profile.edit',
        component: () => import('@/views/profile/ProfileEditView.vue'),
        meta: { auth: true },
    },
    {
        path: '/profile/password',
        name: 'profile.password',
        component: () => import('@/views/profile/ChangePasswordView.vue'),
        meta: { auth: true },
    },

    // Notifications
    {
        path: '/notifications',
        name: 'notifications.index',
        component: () => import('@/views/notifications/NotificationListView.vue'),
        meta: { auth: true },
    },

    // Historique emails
    {
        path: '/mailbox',
        name: 'mailbox.index',
        component: () => import('@/views/messages/MailboxView.vue'),
        meta: { auth: true },
    },
    {
        path: '/mail-history',
        name: 'mail.history',
        component: () => import('@/views/messages/MailHistoryView.vue'),
        meta: { auth: true },
    },
    {
        path: '/agent-cards/scan',
        name: 'agent-cards.scan',
        component: () => import('@/views/agent-cards/AgentCardScannerView.vue'),
        meta: { auth: true },
    },
    {
        path: '/agent-cards/verify/:token',
        name: 'agent-cards.verify',
        component: () => import('@/views/agent-cards/AgentCardVerifyView.vue'),
        meta: { layout: 'guest' },
    },
    {
        path: '/notifications/:id/read',
        name: 'notifications.read',
        redirect: to => ({ name: 'notifications.index' }),
        beforeEnter: async (to) => {
            try {
                const { markRead } = await import('@/api/notifications')
                await markRead(to.params.id)
            } catch (_) { /* silently ignore */ }
            return { name: 'notifications.index' }
        },
        meta: { auth: true },
    },

    // Documents GED
    {
        path: '/documents',
        name: 'documents.index',
        component: () => import('@/views/documents/DocumentListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/documents/create',
        name: 'documents.create',
        redirect: { name: 'documents.index' },
        meta: { auth: true },
    },
    {
        path: '/documents/:id',
        name: 'documents.show',
        component: () => import('@/views/documents/DocumentShowView.vue'),
        meta: { auth: true },
    },

    // Requests (Demandes)
    {
        path: '/requests',
        name: 'requests.index',
        component: () => import('@/views/rh/requests/RequestListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/requests/create',
        name: 'requests.create',
        component: () => import('@/views/rh/requests/RequestCreateView.vue'),
        meta: { auth: true },
    },
    {
        path: '/requests/:id',
        name: 'requests.show',
        component: () => import('@/views/rh/requests/RequestShowView.vue'),
        meta: { auth: true },
    },
    {
        path: '/requests/:id/edit',
        name: 'requests.edit',
        component: () => import('@/views/rh/requests/RequestEditView.vue'),
        meta: { auth: true },
    },

    // Signalements
    {
        path: '/signalements',
        name: 'signalements.index',
        component: () => import('@/views/rh/signalements/SignalementListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/signalements/create',
        name: 'signalements.create',
        component: () => import('@/views/rh/signalements/SignalementCreateView.vue'),
        meta: { auth: true },
    },
    {
        path: '/signalements/:id',
        name: 'signalements.show',
        component: () => import('@/views/rh/signalements/SignalementShowView.vue'),
        meta: { auth: true },
    },
    {
        path: '/signalements/:id/edit',
        name: 'signalements.edit',
        component: () => import('@/views/rh/signalements/SignalementEditView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'] },
    },

    // Taches
    {
        path: '/taches',
        name: 'taches.index',
        component: () => import('@/views/taches/TacheListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/taches/assignees-par-moi',
        name: 'taches.assigned-by-me',
        component: () => import('@/views/taches/TacheListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/taches/create',
        name: 'taches.create',
        redirect: { name: 'taches.index', query: { create: '1' } },
        meta: { auth: true },
    },
    {
        path: '/taches/:id',
        name: 'taches.show',
        component: () => import('@/views/taches/TacheShowView.vue'),
        meta: { auth: true },
    },

    // Plan de Travail
    {
        path: '/plan-travail',
        name: 'plan-travail.index',
        component: () => import('@/views/plan-travail/PlanTravailListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },
    {
        path: '/adm-pta',
        name: 'adm-pta.index',
        component: () => import('@/views/plan-travail/PlanTravailListView.vue'),
        meta: { auth: true, ptaAdmin: true, preserveQueryView: true },
    },
    {
        path: '/plan-travail/create',
        name: 'plan-travail.create',
        component: () => import('@/views/plan-travail/PlanTravailCreateView.vue'),
        meta: { auth: true },
    },
    {
        path: '/plan-travail/:id',
        name: 'plan-travail.show',
        component: () => import('@/views/plan-travail/PlanTravailShowView.vue'),
        meta: { auth: true },
    },
    {
        path: '/plan-travail/:id/edit',
        name: 'plan-travail.edit',
        component: () => import('@/views/plan-travail/PlanTravailEditView.vue'),
        meta: { auth: true },
    },

    // Documents Travail
    {
        path: '/documents-travail',
        name: 'documents-travail.index',
        component: () => import('@/views/documents-travail/DocumentTravailListView.vue'),
        meta: { auth: true, preserveQueryView: true },
    },

    // Absences
    {
        path: '/mes-absences',
        name: 'mes-absences',
        component: () => import('@/views/absences/AbsenceListView.vue'),
        meta: { auth: true },
    },

    // Planning conges de ma structure
    {
        path: '/mon-planning-conges',
        name: 'mon-planning-conges',
        component: () => import('@/views/holidays/MyHolidayPlanningView.vue'),
        meta: { auth: true },
    },

    // Messages
    {
        path: '/messages/:id',
        name: 'messages.show',
        component: () => import('@/views/messages/MessageShowView.vue'),
        meta: { auth: true },
    },

    // Communiques public
    {
        path: '/communiques/:id',
        name: 'communiques.show-public',
        component: () => import('@/views/rh/communiques/CommuniqueShowView.vue'),
        meta: { auth: true },
    },

    // ── RH Routes (role-restricted in guards) ──
    {
        path: '/rh/dashboard',
        name: 'rh.dashboard',
        component: () => import('@/views/dashboard/RhDashboardView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true },
    },
    {
        path: '/rh/agents',
        name: 'rh.agents.index',
        component: () => import('@/views/rh/agents/AgentListView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP', 'Section Nouvelle Technologie', 'Chef Section Nouvelle Technologie', 'Chef de Section Nouvelle Technologie'], allowAssistantRH: true, allowLocalRH: true, allowAgentManagerRole: true, preserveQueryView: true },
    },
    {
        path: '/rh/agents/create',
        name: 'rh.agents.create',
        component: () => import('@/views/rh/agents/AgentCreateView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], allowAssistantRH: true, allowAgentManagerRole: true, assistantPermission: 'create_agent' },
    },
    {
        path: '/rh/agents/:id',
        name: 'rh.agents.show',
        component: () => import('@/views/rh/agents/AgentShowView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP', 'Section Nouvelle Technologie', 'Chef Section Nouvelle Technologie', 'Chef de Section Nouvelle Technologie'], allowAssistantRH: true, allowLocalRH: true, allowAgentManagerRole: true },
    },
    {
        path: '/rh/agents/:id/card',
        name: 'rh.agents.card',
        component: () => import('@/views/rh/agents/AgentCardPrintView.vue'),
        meta: { auth: true, adminNT: true },
    },
    {
        path: '/rh/agents/:id/edit',
        name: 'rh.agents.edit',
        component: () => import('@/views/rh/agents/AgentEditView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], allowAssistantRH: true, allowAgentManagerRole: true, assistantPermission: 'edit_agent' },
    },

    // RH Pointages
    {
        path: '/rh/pointages',
        name: 'rh.pointages.index',
        component: () => import('@/views/rh/pointages/PointageListView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },
    {
        path: '/rh/pointages/create',
        name: 'rh.pointages.create',
        component: () => import('@/views/rh/pointages/PointageCreateViewOffline.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },
    {
        path: '/rh/pointages/daily',
        name: 'rh.pointages.daily',
        component: () => import('@/views/rh/pointages/PointageDailyView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },
    {
        path: '/rh/pointages/monthly',
        name: 'rh.pointages.monthly',
        component: () => import('@/views/rh/pointages/PointageMonthlyView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },
    {
        path: '/rh/pointages/:id',
        name: 'rh.pointages.show',
        component: () => import('@/views/rh/pointages/PointageShowView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },
    {
        path: '/rh/pointages/:id/edit',
        name: 'rh.pointages.edit',
        component: () => import('@/views/rh/pointages/PointageEditView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], allowAssistantRH: true, allowLocalRH: true },
    },

    // RH Communiques
    {
        path: '/rh/communiques',
        name: 'rh.communiques.index',
        component: () => import('@/views/rh/communiques/CommuniqueListView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], notAssistantRH: true },
    },
    {
        path: '/rh/communiques/create',
        name: 'rh.communiques.create',
        component: () => import('@/views/rh/communiques/CommuniqueCreateView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], notAssistantRH: true },
    },

    // RH Affectations
    {
        path: '/rh/affectations',
        name: 'rh.affectations.index',
        component: () => import('@/views/rh/affectations/AffectationListView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], notAssistantRH: true },
    },
    {
        path: '/rh/affectations/create',
        name: 'rh.affectations.create',
        component: () => import('@/views/rh/affectations/AffectationCreateView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], notAssistantRH: true },
    },
    {
        path: '/rh/affectations/:id/edit',
        name: 'rh.affectations.edit',
        component: () => import('@/views/rh/affectations/AffectationEditView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN'], notAssistantRH: true },
    },

    // RH Gestion des Congés
    {
        path: '/rh/conges',
        redirect: { name: 'rh.holidays.planning' },
    },
    {
        path: '/rh/holidays/planning',
        name: 'rh.holidays.planning',
        component: () => import('@/views/rh/holidays/HolidayPlanningView.vue'),
        meta: { auth: true },
    },
    {
        path: '/rh/holidays/planning/:id/edit',
        name: 'rh.holidays.planning-edit',
        component: () => import('@/views/rh/holidays/HolidayPlanningEditView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], notAssistantRH: true },
    },
    {
        path: '/rh/holidays/requests',
        name: 'rh.holidays.requests',
        component: () => import('@/views/rh/holidays/HolidayRequestsView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], notAssistantRH: true },
    },
    {
        path: '/rh/holidays/statuses',
        name: 'rh.holidays.statuses',
        component: () => import('@/views/rh/holidays/AgentStatusView.vue'),
        meta: { auth: true, roles: ['Section ressources humaines', 'RH National', 'RH Provincial', 'SEN', 'SEP'], notAssistantRH: true },
    },

    // ── Performance des agents ──
    {
        path: '/performance/dashboard',
        name: 'performance.dashboard',
        component: () => import('@/views/performance/PerformanceDashboardView.vue'),
        meta: { auth: true, roles: ['SEN', 'RH National', 'RH Nationale'], allowTeamManagerRole: true },
    },
    {
        path: '/performance/agents/:id',
        name: 'performance.agents.show',
        component: () => import('@/views/performance/AgentPerformanceDetailView.vue'),
        meta: { auth: true, roles: ['SEN', 'RH National', 'RH Nationale'], allowTeamManagerRole: true },
    },
    {
        path: '/performance/validations',
        name: 'performance.validations',
        component: () => import('@/views/performance/EvaluationPendingListView.vue'),
        meta: { auth: true, roles: ['SEN', 'RH National', 'RH Nationale'] },
    },
    {
        path: '/performance/evaluations/create',
        name: 'performance.evaluations.create',
        component: () => import('@/views/performance/EvaluationFormView.vue'),
        meta: { auth: true, roles: ['SEN', 'RH National', 'RH Nationale'], allowTeamManagerRole: true },
    },
    {
        path: '/performance/evaluations/:id/edit',
        name: 'performance.evaluations.edit',
        component: () => import('@/views/performance/EvaluationFormView.vue'),
        meta: { auth: true, roles: ['SEN', 'RH National', 'RH Nationale'], allowTeamManagerRole: true },
    },

    // ── Admin Routes ──
    {
        path: '/admin',
        meta: { auth: true, adminNT: true, layout: 'admin' },
        children: [
            {
                path: '',
                redirect: '/admin/parametres',
            },
            {
                path: 'parametres',
                name: 'admin.dashboard',
                component: () => import('@/views/admin/AdminDashboardView.vue'),
                meta: { auth: true, adminNT: true, layout: 'admin' },
            },
            {
                path: 'deployment',
                name: 'admin.deployment.index',
                component: () => import('@/views/admin/deployment/DeploymentView.vue'),
                meta: { auth: true, adminNT: true, superAdmin: true, layout: 'admin' },
            },
            {
                path: 'diagnostics',
                name: 'admin.diagnostics',
                component: () => import('@/views/admin/DiagnosticView.vue'),
                meta: { auth: true, adminNT: true, superAdmin: true, layout: 'admin' },
            },
            {
                path: 'ip-allowlist',
                name: 'admin.ip-allowlist',
                component: () => import('@/views/admin/security/IpAllowlistView.vue'),
                meta: { auth: true, adminNT: true, superAdmin: true, layout: 'admin' },
            },
            {
                path: 'agents/import',
                name: 'admin.agents.import',
                component: () => import('@/views/admin/agents/AgentImportView.vue'),
                meta: { auth: true, adminNT: true, layout: 'admin' },
            },
            {
                path: 'cartes-agents',
                name: 'admin.agent-cards.settings',
                component: () => import('@/views/admin/AgentCardSettingsView.vue'),
                meta: { auth: true, adminNT: true, layout: 'admin' },
            },
            // CRUD entities
            { path: 'provinces', name: 'admin.provinces.index', component: () => import('@/views/admin/provinces/ProvinceListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'provinces/create', name: 'admin.provinces.create', component: () => import('@/views/admin/provinces/ProvinceFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'provinces/:id/edit', name: 'admin.provinces.edit', component: () => import('@/views/admin/provinces/ProvinceFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'grades', name: 'admin.grades.index', component: () => import('@/views/admin/grades/GradeListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'grades/create', name: 'admin.grades.create', component: () => import('@/views/admin/grades/GradeFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'grades/:id/edit', name: 'admin.grades.edit', component: () => import('@/views/admin/grades/GradeFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'roles', name: 'admin.roles.index', component: () => import('@/views/admin/roles/RoleListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'roles/create', name: 'admin.roles.create', component: () => import('@/views/admin/roles/RoleFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'roles/:id/edit', name: 'admin.roles.edit', component: () => import('@/views/admin/roles/RoleFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'departments', name: 'admin.departments.index', component: () => import('@/views/admin/departments/DepartmentListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'departments/create', name: 'admin.departments.create', component: () => import('@/views/admin/departments/DepartmentFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'departments/:id/edit', name: 'admin.departments.edit', component: () => import('@/views/admin/departments/DepartmentFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'fonctions', name: 'admin.fonctions.index', component: () => import('@/views/admin/fonctions/FonctionListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'fonctions/create', name: 'admin.fonctions.create', component: () => import('@/views/admin/fonctions/FonctionFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'fonctions/:id/edit', name: 'admin.fonctions.edit', component: () => import('@/views/admin/fonctions/FonctionFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'job-descriptions', name: 'admin.job-descriptions.index', component: () => import('@/views/admin/job-descriptions/JobDescriptionListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'sections', name: 'admin.sections.index', component: () => import('@/views/admin/sections/SectionListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'sections/create', name: 'admin.sections.create', component: () => import('@/views/admin/sections/SectionFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'sections/:id/edit', name: 'admin.sections.edit', component: () => import('@/views/admin/sections/SectionFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'cellules', name: 'admin.cellules.index', component: () => import('@/views/admin/cellules/CelluleListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'cellules/create', name: 'admin.cellules.create', component: () => import('@/views/admin/cellules/CelluleFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'cellules/:id/edit', name: 'admin.cellules.edit', component: () => import('@/views/admin/cellules/CelluleFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'localites', name: 'admin.localites.index', component: () => import('@/views/admin/localites/LocaliteListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'localites/create', name: 'admin.localites.create', component: () => import('@/views/admin/localites/LocaliteFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'localites/:id/edit', name: 'admin.localites.edit', component: () => import('@/views/admin/localites/LocaliteFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'organes', name: 'admin.organes.index', component: () => import('@/views/admin/organes/OrganeListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'organes/create', name: 'admin.organes.create', component: () => import('@/views/admin/organes/OrganeFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'organes/:id/edit', name: 'admin.organes.edit', component: () => import('@/views/admin/organes/OrganeFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'utilisateurs', name: 'admin.utilisateurs.index', component: () => import('@/views/admin/utilisateurs/UtilisateurListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'utilisateurs/create', name: 'admin.utilisateurs.create', component: () => import('@/views/admin/utilisateurs/UtilisateurFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'utilisateurs/:id/edit', name: 'admin.utilisateurs.edit', component: () => import('@/views/admin/utilisateurs/UtilisateurFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'documents-travail', name: 'admin.documents-travail.index', component: () => import('@/views/admin/documents-travail/DocTravailListView.vue'), meta: { auth: true, adminNT: true, superAdmin: true, docsTravail: true, layout: 'admin' } },
            { path: 'documents-travail/create', name: 'admin.documents-travail.create', component: () => import('@/views/admin/documents-travail/DocTravailFormView.vue'), meta: { auth: true, adminNT: true, superAdmin: true, docsTravail: true, layout: 'admin' } },
            { path: 'documents-travail/:id/edit', name: 'admin.documents-travail.edit', component: () => import('@/views/admin/documents-travail/DocTravailFormView.vue'), meta: { auth: true, adminNT: true, superAdmin: true, docsTravail: true, layout: 'admin' } },
            { path: 'categories-documents', name: 'admin.categories-documents.index', component: () => import('@/views/admin/categories-documents/CategorieDocListView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'categories-documents/create', name: 'admin.categories-documents.create', component: () => import('@/views/admin/categories-documents/CategorieDocFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'categories-documents/:id/edit', name: 'admin.categories-documents.edit', component: () => import('@/views/admin/categories-documents/CategorieDocFormView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'logs', name: 'admin.logs', component: () => import('@/views/admin/AdminLogsView.vue'), meta: { auth: true, adminNT: true, layout: 'admin' } },
            { path: 'audit-logs', name: 'admin.audit-logs', component: () => import('@/views/admin/AuditLogView.vue'), meta: { auth: true, adminNT: true, superAdmin: true, layout: 'admin' } },
        ],
    },

    // Renforcement des Capacités
    { path: '/renforcements', name: 'renforcements.index', component: () => import('@/views/renforcements/FormationListView.vue'), meta: { auth: true } },
    { path: '/renforcements/create', name: 'renforcements.create', component: () => import('@/views/renforcements/FormationFormView.vue'), meta: { auth: true } },
    { path: '/renforcements/report/monthly', name: 'renforcements.report.monthly', component: () => import('@/views/renforcements/FormationReportView.vue'), meta: { auth: true } },
    { path: '/renforcements/report/annual', name: 'renforcements.report.annual', component: () => import('@/views/renforcements/FormationReportView.vue'), meta: { auth: true } },
    { path: '/renforcements/:id', name: 'renforcements.show', component: () => import('@/views/renforcements/FormationShowView.vue'), meta: { auth: true } },
    { path: '/renforcements/:id/edit', name: 'renforcements.edit', component: () => import('@/views/renforcements/FormationFormView.vue'), meta: { auth: true } },

    // 404
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/errors/NotFoundView.vue'),
        meta: { layout: 'guest' },
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    },
})

// ── Chunk load error recovery ──
// After a new deployment, old chunk hashes become invalid.
// Catch the import error and reload the page once to get fresh assets.
router.onError((error, to) => {
    recoverFromAssetLoadFailure(error, to.fullPath)
})

router.beforeEach(async (to) => {
    const auth = useAuthStore()

    if (to.meta.auth && auth.loading && !auth.hasSessionHint()) {
        auth.loading = false
        auth.clearUser()
    } else if (auth.loading) {
        await auth.fetchUser()
    }

    if (to.meta.guest && auth.isAuthenticated) {
        return { name: 'dashboard' }
    }

    if (to.meta.auth && !auth.isAuthenticated) {
        return { name: 'login', query: { redirect: to.fullPath } }
    }

    if (to.meta.roles && !auth.isSuperAdmin) {
        const userRole = auth.role?.toLowerCase()
        const allowed = to.meta.roles.map(r => r.toLowerCase())
        const semanticallyAllowed = (allowed.includes('sep') && auth.isSEP)
            || (to.meta.allowAssistantRH && auth.isRhOperationalAssistant)
            || (to.meta.allowLocalRH && (auth.isRhLocal || auth.isSEL))
            || (to.meta.allowAgentManagerRole && auth.isCafOrSelAgentManager)
            || (to.meta.allowTeamManagerRole && auth.canManageTeamPerformance)

        if (!allowed.includes(userRole) && !semanticallyAllowed) {
            return { name: 'dashboard' }
        }
    }

    if ((auth.isRhOperationalAssistant || auth.isCafOrSelAgentManager) && to.meta.assistantPermission && !auth.hasPermission(to.meta.assistantPermission)) {
        return { name: auth.isCafOrSelAgentManager ? 'rh.agents.index' : 'rh.dashboard' }
    }

    if (to.meta.docsTravail && !auth.canManageDocsTravail) {
        return { name: 'documents-travail.index' }
    }

    if (to.meta.adminNT && !auth.isAdminNT) {
        return { name: 'dashboard' }
    }

    if (to.meta.ptaAdmin && !auth.canAdminPta) {
        return { name: 'dashboard' }
    }

    if (to.meta.notAssistantRH && auth.isRhOperationalAssistant) {
        return { name: 'rh.dashboard' }
    }

    if (to.meta.superAdmin && !auth.isSuperAdmin) {
        return { name: 'admin.dashboard' }
    }
})

export default router
