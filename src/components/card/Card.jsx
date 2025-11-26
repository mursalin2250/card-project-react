import React from 'react'
import {Bookmark} from "lucide-react";
import styles from "./card.module.css";

const Card = (props) => {
  return (
    <>
        <div className={styles.card}>
            <div className={styles.cardTop}>
                <img src={props.logo} alt="" />
                <button className={styles.saveBtn}>Save <Bookmark size={10}/></button>
            </div>
            <div className='card-middle'>
                <div>
                    <h3>{props.company}</h3>
                    <p>{props.postTime}</p>
                </div>
                <div className={styles.designation}>
                    <h2>{props.title}</h2>
                </div>
                <div className={styles.attributes}>
                    <div className={styles.attributeWrapper}>
                        <p>{props.jobType}</p>
                    </div>
                    <div className={styles.attributeWrapper}>
                        <p>{props.level}</p>
                    </div>
                </div>
            </div>
            <div className={styles.cardBottom}>
                <div className={styles.amountWrapper}>
                    <h4>{props.rate}</h4>
                    <p>{props.location}</p>
                </div>
                <div className={styles.applyBtnWrapper}>
                    <button>Apply Now</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Card