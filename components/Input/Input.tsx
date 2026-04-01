import { TextInput, TextInputProps } from "@mantine/core";

interface CustomInputProps extends TextInputProps {}

const CustomInput = (props: CustomInputProps) => {
  return <TextInput {...props} />;
};

export { TextInput };
