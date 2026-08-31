# BRANCH ASECA DANGACHUA

A glassmorphism-first multi-school ERP + CMS foundation for ADIVASI SOCIO-EDUCATIONAL & CULTURAL ASSOCIATION, ODISHA (ASECA).

## Included
Public landing page, admin dashboard shell, school directory, SMC, students, teachers, staff, academics, attendance, examinations/results, report cards, timetable, library, notices, events, gallery, achievements, document vault, certificates, ID cards, culture resources, media library, pages/page builder, reports, import/export center, users/permissions, notifications, audit logs and settings UI.

## Security / architecture foundation
PostgreSQL schema includes organization → branch → school tenancy, users/roles, RLS-ready school assignments, masked identity metadata, private/public assets, audit logs and asynchronous import/export jobs.

## Explicit exclusions
There are intentionally no fees, payments, financial transactions, revenue, receipts, payment gateways, hostel buildings, rooms, beds, wardens or hostel allocation models.

## Run
npm install
npm run dev

Web: http://localhost:5173
API: http://localhost:4000/health
