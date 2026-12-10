import { expect } from '@wdio/globals'
import SearchBar from '../pageobjects/searchBar.js'



describe('Searching in Smilen', () => {
    it('should search options with results', async () => {
      for (let i=0; i<SearchBar.inputPositive.length; i++) {  
        await SearchBar.goTo();
        await SearchBar.searchOptions(SearchBar.inputPositive[i]);
        await SearchBar.magnifyingGlassInside.click();
        await expect (SearchBar.searchResultsPositive).toExist();
      }
    }),
    it('should search options with no results', async () => {    
        for (let i=0; i<SearchBar.inputNegative.length; i++) {  
        await SearchBar.goTo();
        await SearchBar.searchOptions(SearchBar.inputNegative[i]);
        await SearchBar.magnifyingGlassInside.click();
        await expect(SearchBar.searchResultsNegative).toHaveText(expect.stringContaining('No results'));
    }
    })
     it('should test limits of search bar', async () => {    
        await SearchBar.goTo();
        await SearchBar.searchOptions(SearchBar.limitUpper);
        await SearchBar.xDeleteInside.click();
        await SearchBar.goTo();
        await SearchBar.magnifyingGlass.click();
        await (SearchBar.limitLower);
        await SearchBar.magnifyingGlassInside.click();
        await expect(SearchBar.searchPage).toHaveText('Search');
    })
})
