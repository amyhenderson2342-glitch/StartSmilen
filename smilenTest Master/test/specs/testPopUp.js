import { expect } from '@wdio/globals'
import LoginPopUp from '../pageobjects/popUp.js'


describe('reserve a spot', () => {
    it('should set up valid credentials', async () => {
        await LoginPopUp.redirect('/popUp');

        await LoginPopUp.popUp('MyName', 'test@testthisemail.com');
        await expect(LoginPopUp.newPopUp).toHaveText('Secure Your Spot Now and Get The Smilen For $99!')
    })

    it ('should give error and not set up', async () => {
        await LoginPopUp.redirect('/popUp');
        await LoginPopUp.popUp('', 'test@testthisemail.com');
        await expect (LoginPopUp.error1).toHaveText('This field is required')
        await LoginPopUp.redirect('/popUp');
        await LoginPopUp.popUp('MyName', '');
        await expect (LoginPopUp.error2).toHaveText('This field is required')
        await LoginPopUp.redirect('/popUp');
        await LoginPopUp.popUp('MyName', 'MyName');
        await expect (LoginPopUp.error2).toHaveText('This email is invalid')
        await LoginPopUp.redirect('/popUp');
        await LoginPopUp.popUp('', '');
        await expect (LoginPopUp.error1).toHaveText('This field is required')
        await expect (LoginPopUp.error2).toHaveText('This field is required')
    })
})
