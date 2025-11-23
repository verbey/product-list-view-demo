import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { productsAdapter } from './productsSlice';

export const productsSelectors = productsAdapter.getSelectors(
    (state: RootState) => state.products
);

export const selectFilter = (state: RootState) => state.products.filter;

export const selectSortedProducts = createSelector(
    [productsSelectors.selectAll, selectFilter],
    (products, filter) => {
        return [...products].sort((a, b) => {
            if (filter === 'a-z') {
                const nameDiff = a.name.localeCompare(b.name);
                if (nameDiff !== 0) return nameDiff;
                return a.count - b.count;
            }

            else {
                const countDiff = b.count - a.count;
                if (countDiff !== 0) return countDiff;
                return a.name.localeCompare(b.name);
            }

            return 0;
        });
    }
);