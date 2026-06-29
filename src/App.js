import './App.css';
import RegistrationForm from './components/RegistrationForm';
import styles from './components/styles.module.css'
import FormPreview from './components/FormPreview';
import { useState } from 'react';



function App() {
  const [name, setName] = useState('Your name');
  const [surname, setSurname] = useState('Your surname');
  const [birthdate, setBirthdate] = useState('Your birthdate');
  const [score, setScore] = useState('Your score');
  const [imageUrl, setImage] = useState();



  return (
    <div id={styles.app}>
      <RegistrationForm setName={setName} setSurname={setSurname} setBirthdate={setBirthdate} setScore={setScore} setImage={setImage} />
      <FormPreview name={name} surname={surname} birthdate={birthdate} score={score} imageUrl={imageUrl} />

    </div>
  );
}

export default App;
