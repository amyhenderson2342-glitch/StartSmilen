import { expect } from '@wdio/globals'
import homeSearch from '../pageobjects/homeSearch.js'



describe('Searching in Smilen', () => {
    it('should search options with results', async () => {
      for (let i=0; i<homeSearch.inputPositive.length; i++) {  
        await homeSearch.open();
        await homeSearch.searchOptions(homeSearch.inputPositive[i]);
        await homeSearch.magnifyingGlassInside.click();
        await expect (homeSearch.searchResultsPositive).toExist();
      }
    }),
    it('should search options with no results', async () => {    
        for (let i=0; i<homeSearch.inputNegative.length; i++) {  
        await homeSearch.open();
        await homeSearch.searchOptions(homeSearch.inputNegative[i]);
        await homeSearch.magnifyingGlassInside.click();
        await expect(homeSearch.searchResultsNegative).toHaveText(expect.stringContaining('No results'));
    }
    })
     it('should test limits of search bar', async () => {    
        await homeSearch.open();
        await homeSearch.searchOptions(homeSearch.limitUpper);
        await homeSearch.xDeleteInside.click();
        await homeSearch.open();
        await homeSearch.magnifyingGlass.click();
        await (homeSearch.limitLower);
        await homeSearch.magnifyingGlassInside.click();
        await expect(homeSearch.searchPage).toHaveText('Search');
    })
})

