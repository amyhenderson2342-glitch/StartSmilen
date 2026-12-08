import { browser } from '@wdio/globals'

export default class SmilenHome {
    goTo (path = '') {
        return browser.url(`https://startsmilen.com/${path}`)
    }
}

