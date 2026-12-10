import { $ } from '@wdio/globals'
import Base from './base.js';


class LoginPopUp extends Base {
    
    get openPopUp () {
        return $('a.sgk-cta-btn');
    }

    get inputName () {
        return $('#first_name_01KP776HDYGDZF9MQ1PR44W48M');
    }

    get inputEmail() {
        return $('#email_01KP776HE4HAE9JVJNMP31V49H');
    }

    get btnSubmit () {
        return $('[data-action-id]');
    }

    get newPopUp () {
        return $('#rich-text-01KP776HDH88D2NBFN3EXNG4TN');
    }

    get error1 () {
        return $('span#klaviyo_ariaid_4.needsclick.kl-private-reset-css-Xuajs1');
    }

    get error2 () {
        return $('span#klaviyo_ariaid_5.needsclick.kl-private-reset-css-Xuajs1');
    }
    
    async popUp (name, email) {
        await this.openPopUp.click();
        await this.inputName.setValue(name);
        await this.inputEmail.setValue(email);
        await this.btnSubmit.click();
    }

    redirect () {
        return super.redirect('popUp');
    }
}

export default new LoginPopUp();
