import { expect } from '@wdio/globals'
import LoginPopUp from '../pageobjects/popUpPage.js'


describe('reserve a spot', () => {
    it('should set up valid credentials', async () => {
        await LoginPopUp.open();
        await LoginPopUp.popUp('Amy', 'gi.jo.amsters@gmail.com');
        await expect(LoginPopUp.newPopUp).toExist
    })

    it ('should give error and not set up', async () => {
        await LoginPopUp.open();
        await LoginPopUp.popUp('', 'gi.jo.amsters@gmail.com');
        await expect (LoginPopUp.error1).toExist
        await LoginPopUp.open();
        await LoginPopUp.popUp('Amy', '');
        await expect (LoginPopUp.error2).toExist
        await LoginPopUp.open();
        await LoginPopUp.popUp('Amy', 'Amy');
        await expect (LoginPopUp.error2).toExist
        await LoginPopUp.open();
        await LoginPopUp.popUp('', '');
        await expect (LoginPopUp.error1).toExist
        await expect (LoginPopUp.error2).toExist
    })
})

