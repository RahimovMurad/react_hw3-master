import React from 'react'
import styles from './styles.module.css'

export default function FormPreview(props) { 
    return (
        <section className={styles.registrationForm} id={styles.previewContainer}>
            <h2>Preview</h2>
            <span className={styles.secondaryText}>This is how the registration will appear.</span>
            <div id={styles.previewTop}>
                <img src="./IMGS/student.svg" alt="student" id={styles.previewTopIcon} />
                <h1>Student registration</h1>
            </div>
            <img src={props.imageUrl} alt="profile" id={styles.profileImage} />
            <div id={styles.previewFieldContainer}>
                <div className={styles.previewField}>
                    <div>
                        <img src="./IMGS/--profile.svg" alt="profile" />
                        <span className={styles.fieldDesc}>Name</span>
                    </div>
                    <span className={styles.fieldValue} id={styles.fieldName}>{props.name}</span>
                </div>
                <div className={styles.previewField}>
                    <div>
                        <img src="./IMGS/--profile.svg" alt="profile" />
                        <span className={styles.fieldDesc}>Surname</span>
                    </div>
                    <span className={styles.fieldValue} id={styles.fieldSurname}>{props.surname}</span>
                </div>
                <div className={styles.previewField}>
                    <div>
                        <img src="./IMGS/calendar-broken.svg" alt="calendar" />
                        <span className={styles.fieldDesc}>Birth date</span>
                    </div>
                    <span className={styles.fieldValue} id={styles.fieldBirthDate}>{props.birthdate}</span>
                </div>
                <div className={styles.previewField}>
                    <div>
                        <img src="./IMGS/--star-light.svg" alt="star" />
                        <span className={styles.fieldDesc}>Score</span>
                    </div>
                    <span className={styles.fieldValue} id={styles.fieldScore}>{props.score}</span>
                </div>
            </div>
        </section>
    )
}
