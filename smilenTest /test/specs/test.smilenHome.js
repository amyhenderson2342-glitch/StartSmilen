import { expect } from '@wdio/globals'
import homePage from '../pageobjects/homePage.js'
import newPage from '../pageobjects/newPage.js'


describe('Navigate Homepage', () => {
   beforeEach(async () => {
            await homePage.goTo('');
        })
    it('should navigate the home row menu of the homepage', async () => {
       for (let i=0; i<homePage.homeRow.length; i++){
        await homePage.chosen(homePage.homeRow[i]);
        await expect(newPage.homerowCheck[i]).toHaveText(expect.stringContaining(newPage.homeMenuReturn[i]));
        
       }
    }),

    it('should navigate the bottom menu of the homepage', async () => {
       for (let i=0; i<homePage.bottomRow.length; i++){
        await homePage.chosen(homePage.bottomRow[i]);
        await expect(newPage.bottomrowCheck[i]).toHaveText(expect.stringContaining(newPage.bottomMenuReturn[i]));
        }
    }),

    it('should navigate the last menu of the homepage', async () => {
       for (let i=0; i<homePage.lastRow.length; i++){
        await homePage.chosen(homePage.lastRow[i]);
        await expect(newPage.lastrowCheck[i]).toHaveText(expect.stringContaining(newPage.lastMenuReturn[i]));
        }
    }),

    it('should verify Work With Us page', async () => {
    await homePage.chosen(homePage.workWithUs);
    await expect(newPage.workWithUsCheck).toExist;
    })

})

