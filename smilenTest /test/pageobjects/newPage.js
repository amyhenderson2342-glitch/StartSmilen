import { $ } from '@wdio/globals'
import SmilenHome from './base.js';


class newPage extends SmilenHome {

    get homerowCheck () {
        return [
            $('.cart__empty-text'),
            $('.collection-hero__title'),
            $('.smv__heading'),
            $('.rich-text__heading.rte.inline-richtext.h0.scroll-trigger.animate--slide-in'),
            $('.title--primary'),
            $('.smilen-hero__heading'),
            $('.smilen-hero__heading')
        ];
    }

   get bottomrowCheck () {
        return [
            $('.rich-text__heading.rte.inline-richtext.h0.scroll-trigger.animate--slide-in'),
            $('.collapsible-content'),
            $$('h2.title.inline-richtext.h1')[0],
            $('.title--primary'),
            $('.rich-text__heading.rte.inline-richtext.h1.scroll-trigger.animate--slide-in'),
            $('.shopify-policy__title'),
            $('.shopify-policy__title'),
            $('.shopify-policy__title')
        ];
    }
    get lastrowCheck () {
        return [
            $('.shopify-policy__title'),
            $('.shopify-policy__title'),
            $('.shopify-policy__title'),
            $('.smilen-hero__heading')
        ]
    }

    get workWithUsCheck () {
        return $('#registration-page-frame')
    }


    get homeMenuReturn () {
        return [
            ('Your cart is empty'),
            ('Products'),
            ('See how The Smilen turns'),
            ('We Built This Because We Lived It'),
            ('News'),
            ('Kids are running to brush and floss!'),
            ('Kids are running to brush and floss!')
            ]
        }
    
    get bottomMenuReturn () {
        return [
            ('We Built This Because We Lived It'),
            ('Frequently asked questions'),
            ('Your Setup Path'),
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


export default new newPage();
