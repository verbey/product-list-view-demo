import { useCallback, useEffect, useState } from 'react';

type FormShape = {
    id: string;
    imageUrl: string;
    name: string;
    count: string;
    sizeWidth: string;
    sizeHeight: string;
    weight: string;
};

function useValidateProductForm(form: FormShape) {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = useCallback(() => {
        const e: Record<string, string> = {};

        if (!form.id.trim()) e.id = 'ID is required';
        if (!form.imageUrl.trim()) e.imageUrl = 'Image URL is required';
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.count.trim()) e.count = 'Count is required';
        if (!form.sizeWidth.trim()) e.sizeWidth = 'Width is required';
        if (!form.sizeHeight.trim()) e.sizeHeight = 'Height is required';
        if (!form.weight.trim()) e.weight = 'Weight is required';

        const idNum = Number(form.id);
        if (!e.id && (Number.isNaN(idNum) || idNum < 1)) e.id = 'ID must be a number >= 1';

        const countNum = Number(form.count);
        if (!e.count && (Number.isNaN(countNum) || countNum < 1)) e.count = 'Count must be a number >= 1';

        const widthNum = Number(form.sizeWidth);
        if (!e.sizeWidth && (Number.isNaN(widthNum) || widthNum < 1)) e.sizeWidth = 'Width must be a number >= 1';

        const heightNum = Number(form.sizeHeight);
        if (!e.sizeHeight && (Number.isNaN(heightNum) || heightNum < 1)) e.sizeHeight = 'Height must be a number >= 1';

        setErrors(e);
        return Object.keys(e).length === 0;
    }, [form]);

    useEffect(() => {
        validate();
    }, [validate]);

    return { errors, validate } as const;
}

export default useValidateProductForm;