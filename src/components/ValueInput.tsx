import { DatePicker, Input, InputNumber, Select, type FormProps } from "antd";
import { Dayjs } from 'dayjs';

const { RangePicker } = DatePicker;

interface ValueInputProps {
    fieldType?: string;
    operator?: string;
    value?: OptionType;
    form: FormProps['form'];
    fieldName: number;
    onChange?: (value: OptionType) => void;
}

export type OptionType = string | number | (string | number)[] | Dayjs | [Dayjs | null, Dayjs | null];

const booleanOptions = [
    { label: 'True', value: 'true' },
    { label: 'False', value: 'false' },
];

export default function ValueInput({ fieldType, operator, value, form, fieldName, onChange }: ValueInputProps) {
    switch (fieldType) {
        case 'string':
            return <Select
                showSearch
                mode="tags"
                value={value}
                placeholder="Type a value"
                onChange={onChange}
                notFoundContent={null}
                allowClear
            />
        case 'number':
            switch (operator) {
                case 'between':
                    return <div className="flex gap-1">
                        {/* Min */}
                        <InputNumber changeOnWheel value={(value as number[] | undefined)?.[0]} onChange={(val) => {
                            const newValue = [val, (value as number[] | undefined)?.[1]] as number[];
                            onChange?.(newValue);
                        }} style={{ width: '100%' }} max={form?.getFieldValue(['queries', fieldName, 'value'])?.[1]} />
                        {/* Max */}
                        <InputNumber changeOnWheel value={(value as number[] | undefined)?.[1]} onChange={(val) => {
                            const newValue = [(value as number[] | undefined)?.[0], val] as number[];
                            onChange?.(newValue);
                        }} style={{ width: '100%' }} min={form?.getFieldValue(['queries', fieldName, 'value'])?.[0]} />
                    </div>;
                default:
                    return <InputNumber changeOnWheel value={value as number} onChange={(val) => onChange?.(val as OptionType)} style={{ width: '100%' }} />;
            }
        case 'bool':
            return <Select
                value={value}
                placeholder="Select a value"
                onChange={onChange}
                options={booleanOptions} />;
        case 'time':
            switch (operator) {
                case 'between':
                    return <RangePicker value={value as [Dayjs | undefined, Dayjs | undefined]} onChange={(val) => onChange?.(val as OptionType)} className="w-full" />

                default:
                    return <DatePicker value={value} onChange={onChange} className="w-full" />;
            }
        default:
            return <Input
                value={value as string}
                placeholder="Type a value"
                onChange={(e) => onChange?.(e.target.value)}
            />;
    }
}
