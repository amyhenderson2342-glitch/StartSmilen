import { expect } from '@wdio/globals'
import homePage from '../pageobjects/homePage.js'
import otherPage from '../pageobjects/otherPage.js'


describe('Navigate Homepage', () => {
   beforeEach(async () => {
            await homePage.open('');
        })
    it('should navigate the home row of the homepage', async () => {
       for (let i=0; i<homePage.homeMenuChoice.length; i++){
        await homePage.chosen(homePage.homeMenuChoice[i]);
        await expect(otherPage.homeMenuOptions[i]).toHaveText(expect.stringContaining(otherPage.homeMenuReturn[i]));
        
       }
    }),

    it('should navigate the bottom menu of the homepage', async () => {
       for (let i=0; i<homePage.bottomMenuChoice.length; i++){
        await homePage.chosen(homePage.bottomMenuChoice[i]);
        await expect(otherPage.bottomMenuOptions[i]).toHaveText(expect.stringContaining(otherPage.bottomMenuReturn[i]));
        }
    }),

    it('should navigate the last menu of the homepage', async () => {
       for (let i=0; i<homePage.lastMenuChoice.length; i++){
        await homePage.chosen(homePage.lastMenuChoice[i]);
        await expect(otherPage.lastMenuOptions[i]).toHaveText(expect.stringContaining(otherPage.lastMenuReturn[i]));
        }
    }),

    it('should verify Work With Us page', async () => {
    await homePage.chosen(homePage.workWithUs);
    await expect(otherPage.workWithUsCheck).toExist;
    })

})

