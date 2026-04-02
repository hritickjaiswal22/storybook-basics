import { TextInput, TextInputProps } from "@mantine/core";

interface CustomInputProps extends TextInputProps {}

const CustomInput = (props: CustomInputProps) => {
  return (
    <div className="m-2">
      <TextInput {...props} />
    </div>
  );
};

export { CustomInput };
