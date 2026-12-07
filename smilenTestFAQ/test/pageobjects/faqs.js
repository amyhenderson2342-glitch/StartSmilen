import { $ } from '@wdio/globals'
import SmilenHome from './base.js';

class FAQs extends SmilenHome {
    
    get howDifferentFAQ () {
        return $('#Details-collapsible_row_8Gzgq8-template--19403574575181__collapsible_content_AEhY9M');
    }

    get ageFAQ () {
        return $('#Details-collapsible_row_DKtfMA-template--19403574575181__collapsible_content_AEhY9M');
    }
    
    get moreChildrenFAQ () {
        return $('#Details-collapsible_row_XtAFXU-template--19403574575181__collapsible_content_AEhY9M');
    }

    get cavityCrittersFAQ () {
        return $('#Details-collapsible_row_tHyJep-template--19403574575181__collapsible_content_AEhY9M');
    }

    get safeFAQ () {
        return $('#Details-collapsible_row_j4d8r6-template--19403574575181__collapsible_content_AEhY9M');
    }

    get adventureLastFAQ () {
        return $('#Details-collapsible_row_FtMDAr-template--19403574575181__collapsible_content_AEhY9M');
    }
    get wontBrushDailyFAQ () {
        return  $('#Details-collapsible_row_pyHwFW-template--19403574575181__collapsible_content_AEhY9M');
    }

    get collectingDataFAQ () {
        return $('#Details-collapsible_row_fGTdTM-template--19403574575181__collapsible_content_AEhY9M');
    }

    get arrowUpOpen () {
        return $('[aria-expanded="true"]');
    }

    get arrowDownClosed () {
        return $('[aria-expanded="false"]');
    }


    get questions () {
        return [
            this.howDifferentFAQ,
            this.ageFAQ,
            this.moreChildrenFAQ,
            this.cavityCrittersFAQ,
            this.safeFAQ,
            this.adventureLastFAQ,
            this.wontBrushDailyFAQ,
            this.collectingDataFAQ
        ]
    }
    
    get answers () {
        return [
            ('remind kids to brush'),
            ('designed for kids ages'),
            ('many families do'),
            ('mischievous creatures'),
            ('bathroom use.'),
            ('can continue forever.'),
            ('is built to solve.'),
            ('have any cameras or microphones.'),
        ]
    }

    async openFAQ(question) {
        await question.click();
    }

    
    open () {
        return super.open ('');
    }

}
export default new FAQs();
