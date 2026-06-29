import React from 'react'
import styles from './styles.module.css'


let filePath = '';
let validName = false;
let validSurname = false;
let validDate = false;
let validScore = false;
let validFile = false;

const currentYear = new Date().getFullYear();

export default function RegistrationForm({ setName, setSurname, setBirthdate, setScore, setImage }) {
    function handleReset(nameInput, surnameInput, dateInput, scoreInput, fileInput, fileName) {
        nameInput.value = "";
        surnameInput.value = "";
        dateInput.value = "";
        scoreInput.value = "";
        fileInput.value = "";
        fileName.innerText = "No file chosen";
        filePath = null;

        validName = false;
        validSurname = false;
        validDate = false;
        validScore = false;
        validFile = false;
        resetPreview();
    }

    function resetPreview() {
        setName('Your name');
        setSurname('Your surname');
        setBirthdate('Your birthdate');
        setScore('Your score');
        setImage(null);
    }

    function handleSubmit(nameInput, surnameInput, dateInput, scoreInput, fileInput, fileName, filePath) {
        setName(nameInput.value);
        setSurname(surnameInput.value);
        setBirthdate(dateInput.value);
        setScore(scoreInput.value);
        setImage(filePath);

        nameInput.value = "";
        surnameInput.value = "";
        dateInput.value = "";
        scoreInput.value = "";
        fileInput.value = "";
        fileName.innerText = "No file chosen";
    }

    return (
        <section className={styles.registrationForm}>
            <form action="">

                <h2>Student Registration</h2>
                <span className={styles.secondaryText}>Please fill in all required fields.</span>
                <div className={styles.inputContainer}>
                    <label htmlFor={styles.nameInput} className={styles.inputTitle}>Name
                        <span className={styles.requiredMark}> *</span>
                    </label>
                    <input id={styles.nameInput} type="text" className={`${styles.formInput}`} placeholder='e.g., John' onChange={validateName}
                    />
                    <span className={styles.inputErrorText} id="nameErrorText" >Name must be at least 3 characters</span>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor={styles.surnameInput} className={styles.inputTitle}>Surname
                        <span className={styles.requiredMark}> *</span>
                    </label>
                    <input id={styles.surnameInput} type="text" className={`${styles.formInput}`} placeholder='e.g., Doe' onChange={validateSurname}
                    />
                    <span className={styles.inputErrorText} id="surnameErrorText">Surname must be at least 4 characters</span>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor={styles.dateInput} className={styles.inputTitle}>Birthdate
                        <span className={styles.requiredMark}> *</span>
                    </label>
                    <input id={styles.dateInput} type="date" className={`${styles.formInput}`} onInput={validateDate} min={`${currentYear - 17}-01-01`} max={`${currentYear - 6}-12-31`} />
                    <span className={styles.inputErrorText} id="dateErrorText">Enter valid student birthdate</span>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor={styles.scoreInput} className={styles.inputTitle}>Score
                        <span className={styles.requiredMark}> *</span>
                    </label>
                    <input id={styles.scoreInput} type="number" className={`${styles.formInput}`} placeholder='e.g., 44' onChange={validateScore}
                    />
                    <span className={styles.inputErrorText} id="scoreErrorText">Score must be between 0 and 100</span>
                </div>

                <div className={`${styles.inputContainer}`}>
                    <label htmlFor={styles.imageInput} className={styles.inputTitle}>Student Image
                        <span className={styles.requiredMark}> *</span>
                    </label>
                    <div className={`${styles.fileDescNInputContainer} ${styles.formInput}`}>
                        <span>JPG, PNG, or JPEG</span>
                        <input id={styles.fileInput} type="file" onInput={validateFile} accept='.JPG, .PNG, .JPEG' />
                        <label htmlFor={styles.fileInput} className={styles.uploadLabel}>

                            <span>Upload File</span>
                        </label>
                    </div>
                    <span className={styles.fileName} id="fileNameText">No file chosen</span>
                    <span className={styles.inputErrorText} id="fileErrorText">Invalid file</span>
                </div>


                <div id={styles.infoContainer}>
                    <img src="./IMGS/--info-outline-rounded.svg" alt="info icon" />
                    <span>Fields marked with * are required.</span>
                </div>

                <div id={styles.controlButtons}>
                    <button type='button' id={styles.resetBtn} className={styles.controlBtn} onClick={() => {
                        handleReset(
                            document.getElementById(styles.nameInput),
                            document.getElementById(styles.surnameInput),
                            document.getElementById(styles.dateInput),
                            document.getElementById(styles.scoreInput),
                            document.getElementById(styles.fileInput),
                            document.getElementById("fileNameText"),
                        )
                    }}>
                        <img src="./IMGS/uicons--reset.svg" alt="reset icon" />
                        <span>Reset</span>
                    </button>
                    <button type='button' id={styles.submitBtn} className={styles.controlBtn} onClick={() => {
                        validName && validSurname && validDate && validScore && validFile &&
                            handleSubmit(
                                document.getElementById(styles.nameInput),
                                document.getElementById(styles.surnameInput),
                                document.getElementById(styles.dateInput),
                                document.getElementById(styles.scoreInput),
                                document.getElementById(styles.fileInput),
                                document.getElementById("fileNameText"),
                                filePath,
                            )
                    }}>
                        <img src="./IMGS/--telegram.svg" alt="reset icon" />
                        <span>Submit</span>
                    </button>
                </div>
            </form>

        </section >
    )
}

const validateName = (e) => {
    const nameInputValue = e.target.value;
    const nameErrorText = document.getElementById("nameErrorText");
    if (nameInputValue.length <= 2) {
        nameErrorText.style.display = "block";
        validName = false;
    }
    else {
        nameErrorText.style.display = "none";
        validName = true;
    }
}
const validateSurname = (e) => {
    const surnameInputValue = e.target.value;
    const surnameErrorText = document.getElementById("surnameErrorText");
    if (surnameInputValue.length <= 4) {
        surnameErrorText.style.display = "block";
        validSurname = false;
    }
    else {
        surnameErrorText.style.display = "none";
        validSurname = true;
    }
}

const validateDate = (e) => {
    const dateValue = e.target.value;
    const yearInput = new Date(dateValue).getFullYear();
    const dateErrorText = document.getElementById("dateErrorText");
    if (currentYear - yearInput <= 5 ||
        currentYear - yearInput >= 18
    ) {
        dateErrorText.style.display = "block";
        validDate = false;
    }
    else {
        dateErrorText.style.display = "none"
        validDate = true;
    }
}

const validateScore = (e) => {
    const scoreInputValue = e.target.value;
    const scoreErrorText = document.getElementById("scoreErrorText");
    if (scoreInputValue < 0 ||
        scoreInputValue > 100
    ) {
        scoreErrorText.style.display = "block";
        validScore = false;
    }
    else {
        scoreErrorText.style.display = "none";
        validScore = true;
    }
}

const validateFile = (e) => {


    const fileErrorText = document.getElementById("fileErrorText");
    const file = e.target.files[0];
    if (file) {
        const extension = file.name.split('.').pop().toLowerCase();

        if (extension === "jpg" ||
            extension === "png" ||
            extension === "jpeg") {
            const fileTitleText = document.getElementById("fileNameText");
            fileErrorText.style.display = 'none';
            fileTitleText.innerText = file.name;
            filePath = getFilePath(file);
            validFile = true;
        }
        else {
            fileErrorText.style.display = 'block';
            validFile = false;
        }

    }
    else {
        fileErrorText.style.display = 'block';
        validFile = false;
    }

}

const getFilePath = (file) => {
    const url = URL.createObjectURL(file);
    return url;
}