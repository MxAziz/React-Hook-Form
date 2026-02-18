/* eslint-disable no-unused-vars */
import { useForm } from "react-hook-form"
import './App.css'

function App() {

  const { register, handleSubmit, watch, formState: { errors }, } = useForm();

  function onSubmit(data) {
    console.log('form is submitting', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="">
      <div>
        <label htmlFor="">First Name: </label>
        <input {...register('firstName', {required: true, minLength: 3, })} type="text" />
      </div>
      <br />
      <div>
        <label htmlFor="">Middle Name: </label>
        <input {...register('middleName')} type="text" />
      </div>
      <br />
      <div>
        <label htmlFor="">Last Name: </label>
        <input {...register('lastName')} type="text" />
      </div>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default App
