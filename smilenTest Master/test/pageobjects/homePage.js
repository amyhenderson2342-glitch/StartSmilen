import { $ } from '@wdio/globals'
import SmilenHome from './base.js';

class HomePage extends SmilenHome {
    
    get homeRow () {
        return [
            $('#cart-icon-bubble'),
            $('#HeaderMenu-shop'),
            $('#HeaderMenu-how-it-works'),
            $('#HeaderMenu-about-us'),
            $('#HeaderMenu-blog'),
            $('#HeaderMenu-home'),
            $('.header__heading-logo')
        ]
    }

    get bottomRow () {
        return [
            $$('a.link.link--text.list-menu__item.list-menu__item--link')[0],
            $('[href="/#faq"]'),
            $$('a.link.link--text.list-menu__item.list-menu__item--link')[2],
            $$('a.link.link--text.list-menu__item.list-menu__item--link')[3],
            $('[href="/pages/contact"]'),
            $('//*[contains(text(), "Returns")]'),
            $$('a.link.link--text.list-menu__item.list-menu__item--link')[6],
            $$('a.link.link--text.list-menu__item.list-menu__item--link')[7]
        ]
    }

    get lastRow () {
        return [
            $$('[href="/policies/privacy-policy"]')[1],
            $$('[href="/policies/refund-policy"]')[2],
            $('[href="/policies/terms-of-service"]')
        ]
    }
    
    get workWithUs () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[8];
    }

    async chosen (choice) {
       await choice.waitForDisplayed();
       await choice.waitForClickable();
       await choice.click ();
    }

    goTo () {
        return super.goTo ('');
    }

}
export default new HomePage();
