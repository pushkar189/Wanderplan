import fs from 'fs';
fs.copyFileSync('../../app/trip/[tripId]/day/[day]/page.tsx', './src/pages/TripDayPage.tsx');
console.log('Copied');
