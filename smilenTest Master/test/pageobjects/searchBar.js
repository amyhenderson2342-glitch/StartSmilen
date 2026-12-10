import { $ } from '@wdio/globals'
import SmilenHome from './base.js';

class SearchBar extends SmilenHome {
    
    get magnifyingGlass () {
        return $$('[aria-label="Search"]')[0];
    }

    get searchBar () {
        return $('#Search-In-Modal');
    }
    
    get magnifyingGlassInside () {
        return $$('.icon.icon-search')[1];
    }

    get xDeleteInside () {
        return $$('.icon.icon-close')[2];
    }

    get xDelete () {
        return $$('.icon.icon-close')[3];
    }

    get searchPage () {
        return $('.h2.center')
    }
    get inputPositive () {
        return ['Squishy', 'squishy', 'Dentist', 'dentist', 'Gary', 'gary'] 
    }

    get inputNegative () {
        return ['boo boo ba da', '999']
    }

    get limitUpper () {
        return ('abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()-+');
    }

    get limitLower () {
        return ''
    }

    get searchResultsPositive () {
        return $$('.full-unstyled-link');
    }

    get searchResultsNegative () {
        return $('[role="status"]')
    }

    async searchOptions(nonsense) {
        await this.magnifyingGlass.click();
        await expect (this.searchBar).toExist();
        await this.searchBar.setValue(nonsense);
    }

    
    goTo () {
        return super.goTo ('');
    }
}
export default new SearchBar();
