import{test} from'@playwright/test';
import { MyinfoPage } from '../src/pages/MyinfoPage';
import { DashboardPage } from '../src/pages/DashboardPage';
import { LoginPage } from '../src/pages/LoginPage';

test('modify and verify the personal details', async ({ page }) => {

        const login = new LoginPage(page);
        const dashboard = new DashboardPage(page);
        const myinfo = new MyinfoPage(page);
        await login.goto();
        await login.login('Admin', 'admin123');
        await myinfo.navigateToMyInfo();
        await myinfo.verifyPersonalDetails('sai', 'krishna', 'kavati');
        await dashboard.logout();

});