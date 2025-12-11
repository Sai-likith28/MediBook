const fs = require('fs');
const path = require('path');

const checks = [
    {
        name: 'Backend Environment',
        path: 'backend/.env',
        required: true,
        desc: 'Backend .env file must exist'
    },
    {
        name: 'Backend Config',
        path: 'backend/package.json',
        required: true,
        desc: 'Backend package.json must exist'
    },
    {
        name: 'Frontend Config',
        path: 'frontend/package.json',
        required: true,
        desc: 'Frontend package.json must exist'
    },
    {
        name: 'Frontend Build',
        path: 'frontend/dist/index.html',
        required: true,
        desc: 'Frontend production build (dist) must exist'
    }
];

let failed = false;

console.log('--- MediBook Deployment Readiness Check ---');

checks.forEach(check => {
    const fullPath = path.join(__dirname, check.path);
    if (fs.existsSync(fullPath)) {
        console.log(`[PASS] ${check.name}`);
    } else {
        console.error(`[FAIL] ${check.name} - ${check.desc}`);
        if (check.required) failed = true;
    }
});

if (!failed) {
    console.log('\nMediBook is ready for deployment.');
    console.log('All required configuration files are present.');
    process.exit(0);
} else {
    console.error('\nDeployment check failed. Please fix the missing files.');
    process.exit(1);
}
