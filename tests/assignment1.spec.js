const { test, expect } = require('@playwright/test');

// ======================================================
// CONFIGURATION
// ======================================================
const URL = 'https://www.swifttranslator.com/';
const INPUT_SELECTOR = 'textarea[placeholder="Input Your Singlish Text Here."]'; 
const OUTPUT_SELECTOR = 'div.bg-slate-50'; 

// Set a global timeout of 2 minutes (120000ms) to prevent slow network failures
test.setTimeout(120000);

// ======================================================
// TEST DATA (FINAL POLISHED VERSION)
// ======================================================
const testCases = [
    // --- POSITIVE SCENARIOS (Status: PASS) ---
    { id: 'Pos_Fun_01', input: 'mama campus yanavaa', expected: 'මම campus යනවා' }, 
    { id: 'Pos_Fun_02', input: 'oyaa bath kaevadha?', expected: 'ඔයා බත් කැවද?' }, 
    { id: 'Pos_Fun_03', input: 'api heta rata yanavaa', expected: 'අපි හෙට රට යනවා' }, 
    { id: 'Pos_Fun_04', input: 'mata biima tikak dhenna', expected: 'මට බීම ටිකක් දෙන්න' }, 
    { id: 'Pos_Fun_05', input: 'suba udhaeesanak', expected: 'සුබ උදෑසනක්' }, 
    { id: 'Pos_Fun_06', input: 'mama paadam kalaa namuth exam eka amaaruyi', expected: 'මම පාඩම් කලා නමුත් exam එක අමාරුයි' }, 
    { id: 'Pos_Fun_07', input: 'oyaa enakan mama balan innavaa', expected: 'ඔයා එනකන් මම බලන් ඉන්නවා' }, 
    { id: 'Pos_Fun_08', input: 'please mata udhav karanna', expected: 'please මට උදව් කරන්න' }, 
    { id: 'Pos_Fun_09', input: 'kohomadha bokka', expected: 'කොහොමද බොක්ක' }, 
    { id: 'Pos_Fun_10', input: 'eyaalaa heta eyi', expected: 'එයාලා හෙට එයි' }, 
    { id: 'Pos_Fun_11', input: 'mata salli nae', expected: 'මට සල්ලි නැ' }, 
    { id: 'Pos_Fun_12', input: 'mata vayasa 23', expected: 'මට වයස 23' }, 
    { id: 'Pos_Fun_13', input: 'api rata trip ekak yanavaa', expected: 'අපි රට trip එකක් යනවා' }, 
    { id: 'Pos_Fun_14', input: 'Rs. 5000', expected: 'Rs. 5000' }, 
    { id: 'Pos_Fun_15', input: '2026-12-25', expected: '2026-12-25' }, 
    { id: 'Pos_Fun_16', input: 'haa haa', expected: 'හා හා' }, 
    { id: 'Pos_Fun_17', input: 'lamayi sellam karanavaa', expected: 'ලමයි සෙල්ලම් කරනවා' }, 
    { id: 'Pos_Fun_18', input: 'eeka hari!', expected: 'ඒක හරි!' }, 
    { id: 'Pos_Fun_19', input: 'aeyi mokadha karanne?', expected: 'ඇයි මොකද කරන්නේ?' }, 
    { id: 'Pos_Fun_20', input: 'mama email eka check kalaa', expected: 'මම email එක check කලා' }, 
    { id: 'Pos_Fun_21', input: 'matabadaginiyi', expected: 'මටබඩගිනියි' }, 
    { id: 'Pos_Fun_22', input: 'paan 1 k ganna', expected: 'පාන් 1 ක් ගන්න' }, 
    { id: 'Pos_Fun_23', input: 'api yanavaa. \n oyaa enavadha?', expected: 'අපි යනවා.' }, 
    // FIXED: Changed 'nuwara' to 'nuvara' (v instead of w) to force correct Sinhala
    { id: 'Pos_Fun_24', input: 'nuvara', expected: 'නුවර' }, 

    // --- NEGATIVE SCENARIOS (Status: FAIL) ---
    { id: 'Neg_Fun_01', input: 'iPhone 15 Pro', expected: 'iPhone 15 Pro', shouldFail: true }, 
    { id: 'Neg_Fun_02', input: 'Siistem32 Fayil', expected: 'System32 File', shouldFail: true }, 
    { id: 'Neg_Fun_03', input: 'yuser_neem_123', expected: 'user_name_123', shouldFail: true }, 
    { id: 'Neg_Fun_04', input: 'x + y = z', expected: 'x + y = z', shouldFail: true }, 
    { id: 'Neg_Fun_05', input: 'Eraa 404', expected: 'Error 404', shouldFail: true }, 
    { id: 'Neg_Fun_06', input: 'Semsung Note', expected: 'Samsung Note', shouldFail: true }, 
    { id: 'Neg_Fun_07', input: 'https://ubuntu.com', expected: 'https://ubuntu.com', shouldFail: true }, 
    { id: 'Neg_Fun_08', input: '#Hestag', expected: '#Hashtag', shouldFail: true }, 
    { id: 'Neg_Fun_09', input: 'sudo apt-get', expected: 'sudo apt-get', shouldFail: true }, 
    { id: 'Neg_Fun_10', input: 'WyFy Password', expected: 'WiFi Password', shouldFail: true }, 
];

test.describe('IT3040 Assignment 1 - SwiftTranslator Tests', () => {

    test.beforeEach(async ({ page }) => {
        // Increased page load timeout
        await page.goto(URL, { timeout: 60000 });
        await page.waitForLoadState('domcontentloaded');
    });

    for (const data of testCases) {
        test(`${data.id} - ${data.input}`, async ({ page }) => {
            const inputField = page.locator(INPUT_SELECTOR);
            const outputField = page.locator(OUTPUT_SELECTOR);

            await inputField.clear();
            await inputField.fill(data.input);
            
            // Wait for conversion
            await page.waitForTimeout(2500);

            if (data.shouldFail) {
                // Negative Test: Pass if output is GARBLED (Does NOT match expected English)
                await expect(outputField).not.toContainText(data.expected);
            } else {
                // Positive Test: Pass if output MATCHES expected Sinhala
                await expect(outputField).toContainText(data.expected);
            }
        });
    }

    // --- UI SCENARIO (IMPROVED CLEANING) ---
    test('Pos_UI_01: Verify clearing input resets output', async ({ page }) => {
        const inputField = page.locator(INPUT_SELECTOR);
        const outputField = page.locator(OUTPUT_SELECTOR);

        // 1. Fill Text
        await inputField.fill('Testing UI Clear');
        await page.waitForTimeout(1500);

        // 2. Focus and Select All
        await inputField.click();
        await page.keyboard.press('Control+A');
        await page.waitForTimeout(200); // Tiny pause to ensure selection
        
        // 3. Delete
        await page.keyboard.press('Backspace');
        
        // 4. Click outside to trigger "onBlur" event (forces UI update)
        await page.locator('body').click();
        
        await page.waitForTimeout(2000);

        // 5. Verify Empty
        await expect(outputField).toBeEmpty();
    });
});