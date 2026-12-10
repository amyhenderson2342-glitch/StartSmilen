import { expect } from '@wdio/globals'
import FAQs from '../pageobjects/faqs.js'

describe('opening and closing FAQs', () => {
    it('should open and close each FAQ', async () => {
        await FAQs.goTo();
        for (let i=0; i<FAQs.answers.length; i++) { 
            const question = await FAQs.questionSelector(i);
            await FAQs.openFAQ(question);
            await expect(FAQs.arrowUpOpen).toExist;
            await expect(question).toHaveText(expect.stringContaining(FAQs.answers[i]));
            await FAQs.openFAQ(question);
            await expect(FAQs.arrowDownClosed).toExist
        } 
    })
})