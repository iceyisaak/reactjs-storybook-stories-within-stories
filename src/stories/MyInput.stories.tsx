// MyInput.stories.tsx
import MyInput from "../components/MyInput";
import React from "react";

export default {
  title: "My Input",
  component: MyInput,
};

// Change stories from () => JSX to (args) => JSX so they accept props
export const SmallInput = (args: React.ComponentProps<typeof MyInput>) => (
  <MyInput width="10rem" {...args} />
);

export const MediumInput = (args: React.ComponentProps<typeof MyInput>) => (
  <MyInput width="20rem" {...args} />
);

export const LargeInput = (args: React.ComponentProps<typeof MyInput>) => (
  <MyInput width="40rem" {...args} />
);
