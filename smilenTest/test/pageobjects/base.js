import { browser } from '@wdio/globals'

export default class SmilenHome {
    open (path = '') {
        return browser.url(`https://startsmilen.com/${path}`)
    }
}

