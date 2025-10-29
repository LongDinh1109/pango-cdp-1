import QueryRecord from './components/QueryRecord'
import { ConfigProvider, Form, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import PangoCDPLogo from './assets/pango-cdp-logo.webp';
import SubmitButton from './components/SubmitButton';
function App() {
  const [form] = Form.useForm();

  const onFinish = (values: unknown) => {
    console.log(values);
  };


  return (
    <>
      <ConfigProvider theme={{
        token: {
          colorPrimary: '#ed6bff',
          borderRadius: 2,
        },
      }}>
        <div className='min-h-screen w-full'>
          <img src={PangoCDPLogo} alt="PangoCDPLogo" className='w-[50px] h-[50px] mx-auto my-2' />
          <div className='w-fit mx-auto border p-5 rounded-lg border-gray-300'>
            <Form
              form={form}
              name="control-hooks"
              onFinish={onFinish}
            >
              <Form.List name="queries" initialValue={[{}]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => {
                      const isLatest = key === fields[fields.length - 1].key;
                      return <div key={key}>
                        <div className='flex gap-3 items-center'>
                          <QueryRecord form={form} name={name} onRemove={() => remove(name)} isLastItem={fields.length === 1} />
                          {isLatest && <PlusOutlined onClick={() => add()} className='text-fuchsia-400! hover:text-fuchsia-200!' />}
                        </div>
                      </div>
                    })}
                  </>
                )}
              </Form.List>
              <Form.Item>
                <Space>
                  <SubmitButton form={form}>
                    Estimate data size
                  </SubmitButton>
                </Space>
              </Form.Item>
            </Form>
          </div>
        </div>
      </ConfigProvider>
    </>
  )
}

export default App
