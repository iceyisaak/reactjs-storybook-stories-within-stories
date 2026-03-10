// MyInput.tsx
interface MyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  width?: string | number;
}

const MyInput = (props: MyInputProps) => {
  const { width, style, ...rest } = props;
  return <input {...rest} style={{ ...style, width }} />;
};

export default MyInput;
