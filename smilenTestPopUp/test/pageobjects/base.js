import { browser } from '@wdio/globals'


export default class Base {
    
    goTo (path) {
        return browser.url(`https://www.startsmilen.com`)
    }
}
