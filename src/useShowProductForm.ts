import { useState } from 'react';

function useShowProductForm() {
    const [isProductFormVisible, setIsProductFormVisible] = useState<boolean>(false);

    return {
        isProductFormVisible,
        setIsProductFormVisible
    };
}

export default useShowProductForm;