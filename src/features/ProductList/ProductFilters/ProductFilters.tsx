import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectFilter } from '../../products/productsSelectors';
import { setFilter } from '../../products/productsSlice';
import styles from './ProductFilters.module.css';

function ProductFilters() {
    const dispatch = useAppDispatch();
    const filter = useAppSelector(selectFilter);

    return (
        <div className={styles.filterRowWrapper}>
            <div>Filters</div>
            <select
                value={filter}
                onChange={(e) =>
                    dispatch(setFilter(e.target.value as 'a-z' | 'count'))
                }
            >
                <option value="a-z">A–Z</option>
                <option value="count">Count</option>
            </select>
        </div>
    );
}

export default ProductFilters;
