import { $, $$ } from '@wdio/globals'
import SmilenHome from './base.js';

class FAQs extends SmilenHome {

    get arrowUpOpen () {
        return $('[aria-expanded="true"]');
    }

    get arrowDownClosed () {
        return $('[aria-expanded="false"]');
    }

    async questionSelector(id) {
        const question = await $$('div.accordion');
        return question[id];
    }

    get answers () {
        return [
            'remind kids to brush',
            'designed for kids ages',
            'many families do',
            'mischievous creatures',
            'bathroom use.',
            'can continue forever.',
            'is built to solve.',
            'have any cameras or microphones.',
        ]
    }

    async openFAQ(question) {
        await question.click();
    }
    
    goTo () {
        return super.goTo ('');
    }

}
export default new FAQs();
