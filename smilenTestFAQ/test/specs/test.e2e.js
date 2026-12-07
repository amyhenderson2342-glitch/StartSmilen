import { expect } from '@wdio/globals'
import FAQs from '../pageobjects/faqs.js'



describe('opening and closing FAQs', () => {
    it('should open and close each FAQ', async () => {
        await FAQs.open();
        for (let i=0; i<FAQs.questions.length; i++) {  
        await FAQs.openFAQ(FAQs.questions[i]);
        await expect(FAQs.arrowUpOpen).toExist;
        await expect(FAQs.questions[i]).toHaveText(expect.stringContaining(FAQs.answers[i]));
        await FAQs.openFAQ(FAQs.questions[i]);
        await expect(FAQs.arrowDownClosed).toExist
    }
    
    })
})
