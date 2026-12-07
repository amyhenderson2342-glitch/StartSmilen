import { $ } from '@wdio/globals'
import SmilenHome from './base.js';

class HomePage extends SmilenHome {
    
    get startSmilen () {
        return $('.header__heading');
    }

    get startSmilen2 () {
        return $('.header__heading-logo');
    }
    
    get home () {
        return $('#HeaderMenu-home');
    }

    get shop () {
        return $('#HeaderMenu-shop');
    }

    get kingdom () {
        return $('#HeaderMenu-the-smilen-kingdom');
    }

    get aboutUs () {
        return $('#HeaderMenu-about-us');
    }

    get aboutUs2 () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[0];
    }

    get blog () {
        return $('#HeaderMenu-blog');
    }

    get blog2 () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[2];
    }

    get cart () {
        return $('#cart-icon-bubble');
    }

     get faq () {
        return $('[href="/#faq"]');
    }

     get contact () {
        return $('[href="/pages/contact"]');
    }

     get returns () {
        return $('//*[contains(text(), "Returns")]');
    }

     get privacyPolicy () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[5];
    }

    get privacyPolicy2 () {
        return $$('[href="/policies/privacy-policy"]')[1];
    }

    get refundPolicy () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[6];
    }

    get refundPolicy2 () {
        return $$('[href="/policies/refund-policy"]')[2];
    }

    get workWithUs () {
        return $$('a.link.link--text.list-menu__item.list-menu__item--link')[7];
    }

    get termsOfService () {
        return $('[href="/policies/terms-of-service"]');    
    }

    get homeMenuChoice () {
       return [
            this.shop,
            this.kingdom,
            this.aboutUs,
            this.blog,
            this.cart,
            this.home,
            this.startSmilen
        ]
    }

    get bottomMenuChoice  () {
        return [
            this.aboutUs2,
            this.faq,
            this.blog2,
            this.contact,
            this.returns,
            this.privacyPolicy,
            this.refundPolicy,
        ]
    }

    get lastMenuChoice () {
            return [
            this.privacyPolicy2,
            this.refundPolicy2,
            this.termsOfService,
            this.startSmilen2
        ]
    }


    async chosen (choice) {
       await choice.waitForDisplayed();
       await choice.waitForClickable();
       await choice.click ();
    }

    open () {
        return super.open ('');
    }

}
export default new HomePage();
