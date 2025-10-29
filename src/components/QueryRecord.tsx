import { DeleteOutlined } from '@ant-design/icons';
import { Form, Select, type FormProps } from 'antd';
import { useMemo, useState } from 'react';
import data from '../data/attributes.json';
import ValueInput from './ValueInput';

const OPERATORS = {
    bool: { equals: 'Equals', notEquals: 'Not Equals' },
    string: { equals: 'Equals', notEquals: 'Not Equals', likes: 'Likes', notLikes: "Not Likes", containAll: 'Contains All' },
    number: { equals: 'Equals', gt: 'Greater Than', lt: 'Less Than', gte: 'Greater Than or Equals', lte: 'Less Than or Equals', between: 'Between' },
    time: { between: 'Between', gte: 'Greater Than or Equals', lte: 'Less Than or Equals', equals: 'Equals' },
};

type QueryRecordProps = {
    form: FormProps['form'];
    name: number;
    onRemove: () => void;
    isLastItem?: boolean;
};

const QueryRecord = ({ form, name, onRemove, isLastItem }: QueryRecordProps) => {
    const [selectedField, setSelectedField] = useState<{
        value: string;
        type: string;
    } | null>(null);
    const [oper, setOper] = useState<string>('');

    const fieldData = useMemo(() => {
        return data.attributes.map(item => ({
            value: item.key,
            label: item.name + ' - ' + item.dataType,
        }));
    }, []);

    const OperatorOptions = useMemo(() => {
        if (!selectedField) return [];
        const operators = OPERATORS[selectedField.type as keyof typeof OPERATORS];
        return Object.entries(operators).map(([key, label]) => ({
            value: key,
            label,
        }));
    }, [selectedField]);

    const handleChangeSelectedField = (value: string) => {
        const field = data.attributes.find(item => item.key === value) || null;
        setSelectedField(field ? { value: field.key, type: field.dataType } : null);
        setOper('');
        form?.resetFields([["queries", name, "operator"], ["queries", name, "value"]]);
    }

    const handleChangeOperator = (value: string) => {
        setOper(value);
    }


    return (
        <>
            <div className='flex gap-3'>
                <Form.Item name={[name, "field"]} label="Select field" layout="vertical" rules={[{ required: true, message: 'Please select a field' }]}>
                    <Select
                        style={{ width: 250, textAlign: 'left' }}
                        onChange={handleChangeSelectedField}
                        options={fieldData}
                        labelRender={option => {
                            const label = option.label as string ?? '';
                            return <>
                                <div>{label.split('-')[0]}</div>
                            </>;
                        }}
                    />
                </Form.Item>
                <Form.Item name={[name, "operator"]} label="Operator" layout="vertical" rules={[{ required: true, message: 'Please select a operator' }]}>
                    <Select
                        style={{ width: 250, textAlign: 'left' }}
                        onChange={handleChangeOperator}
                        options={OperatorOptions}
                    />
                </Form.Item>
                <Form.Item name={[name, "value"]} label="Value" layout="vertical" style={{ width: "400px" }} rules={[{ required: true, message: 'Please input a value' }]}>
                    <ValueInput fieldType={selectedField?.type} operator={oper} form={form} fieldName={name}/>
                </Form.Item>
                {!isLastItem && <DeleteOutlined onClick={onRemove} className='text-fuchsia-400! hover:text-fuchsia-200!' />}
            </div >
        </>
    );
};

export default QueryRecord;