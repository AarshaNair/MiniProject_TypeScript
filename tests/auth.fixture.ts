import { test as baseTest } from '@playwright/test';
import fs from 'fs';


export type TestFixtures = {
storageStatePath: string | null;
};


const test = baseTest.extend<TestFixtures>({
storageStatePath: async ({}, use) => {
// Provide path to storage state if you've stored an authenticated state
const path = 'storageState.json';
await use(fs.existsSync(path) ? path : null);
}
});


export { test };
export const expect = test.expect;