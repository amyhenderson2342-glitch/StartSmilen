import { $ } from '@wdio/globals'
import SmilenHome from './base.js';


class otherPage extends SmilenHome {

    get homeCheck () {
        return $('.smilen-hero__heading');
    }

    get shopCheck () {
        return $('.collection-hero__title');
    }

    get kingdomCheck () {
        return $('.tk-hero__eyebrow');
    }

    get aboutUsCheck () {
        return $('.rich-text__heading.rte.inline-richtext.h0.scroll-trigger.animate--slide-in');
    }

    get blogCheck () {
        return $('.title--primary');
    }

    get cartCheck () {
        return $('.cart__empty-text');
    }

    get faqCheck () {
        return $('.collapsible-content');
    }

    get contactCheck () {
        return $('.rich-text__heading.rte.inline-richtext.h1.scroll-trigger.animate--slide-in');
    }

    get returnsRefundCheck () {
        return $('.shopify-policy__title')
    }

    get privacyPolicyCheck () {
        return $('.shopify-policy__title')
    }

    get workWithUsCheck () {
        return $('#registration-page-frame')
    }

    get termsOfServiceCheck () {
        return $('.shopify-policy__title')
    }

    get homeMenuOptions () {
        return [
            this.shopCheck,
            this.kingdomCheck,
            this.aboutUsCheck,
            this.blogCheck,
            this.cartCheck,
            this.homeCheck,
            this.homeCheck,
        ]
    } 
    get bottomMenuOptions () {
        return [
            this.aboutUsCheck,
            this.faqCheck,
            this.blogCheck,
            this.contactCheck,
            this.returnsRefundCheck,
            this.privacyPolicyCheck,
            this.returnsRefundCheck,
        ]
    }

    get lastMenuOptions () {
        return [
            this.privacyPolicyCheck,
            this.returnsRefundCheck,
            this.termsOfServiceCheck,
            this.homeCheck,
        ]
    }

    get homeMenuReturn () {
        return [
            ('Products'),
            ('THE SMILEN ADVENTURE GAME'),
            ('We Built This Because We Lived It'),
            ('News'),
            ('Your cart is empty'),
            ('Kids are running to brush and floss!'),
            ('Kids are running to brush and floss!')
            ]
        }
    
    get bottomMenuReturn () {
        return [
            ('We Built This Because We Lived It'),
            ('Frequently asked questions'),
            ('News'),
            ('Love to Hear From You'),
            ('Refund policy'),
            ('Privacy policy'),
            ('Refund policy'),
        ]
    }

    get lastMenuReturn () {
            return [
            ('Privacy policy'),
            ('Refund policy'),
            ('Terms of service'),
            ('Kids are running to brush and floss!'),
            ]
        }
    }


export default new otherPage();
