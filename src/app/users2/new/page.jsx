"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";


const NewUser = () => {

    const onSubmit=async(e)=>{

    e.preventDefault();
const formdata = new FormData(e.target)
console.log(formdata)
const newUser = Object.fromEntries(formdata.entries())
// console.log(newUser)
const req = await fetch('http://localhost:4000/users',{
    method : 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newUser)
})
const res =await req.json()
console.log(res)
if (res.success) {
  alert('user added successful!!')
  redirect('/users2')
  
}

    }
    return (
        <div className="flex justify-center my-28">
              <Form className="w-full max-w-96" onSubmit={onSubmit}>
      <Fieldset>
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <FieldGroup>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
     
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
          Add user
          </Button>
          <Button type="reset" variant="secondary">
        Reset
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
        </div>
    );
};

export default NewUser;