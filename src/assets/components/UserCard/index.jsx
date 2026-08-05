import { Component } from 'react';
import {FaHeart} from 'react-icons/fa';


import styles from './UserCard.module.css'

class UserCard extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         followers: this.props.userData.socialMedia.followers,
         isFavourite: false
      }
    }

    incrementFollowers = () => {
        this.setState({followers: this.state.followers + 1});

    }

    makeFavourite = () => {
        this.setState({isFavourite: !this.state.isFavourite})
    }

    render() {
        const {firstName, lastName, nickName, gender, avatarImg, socialMedia} = this.props.userData;
        const {followers} = this.state;

        // перестворюю новий обєкт щоб передавати поточне значення followers після зміни стану
        // як пропс для перерендера компонента SocialMedia (інакше я весь час передаю незмінені дані 
        // з вихідного обєкта юзера і в мене відповідно нічого не змінюється в Followers при кліках на +)
        const updSocialMedia = {
            ...socialMedia,
            followers: followers
        }

        const genderDependencyCardShadow = gender === 'male' ? styles.genderShadowBlue : styles.genderShadowPink;
        const genderDependencyBtnColor = gender === 'male' ? styles.genderBlue : styles.genderPink;
        const isFavBtnColorDependency = this.state.isFavourite ? styles.goldFavBtn : styles.greyFavBtn;

        return (
                <article className={`${styles.userCard} ${genderDependencyCardShadow}`}>
                    <div className={styles.userCardInfoWrapper}>
                        <img src={avatarImg} alt={`${firstName} ${lastName}`} className={styles.userCardImg}/>
                        <h2 className={styles.userCardFullName}>{`${firstName} ${lastName}`}</h2>
                        <p className={styles.userCardNickName}>{nickName}</p>
                        <button onClick={this.incrementFollowers} className={`${styles.incrFollowersBtn} ${genderDependencyBtnColor}`}>+</button>
                    </div>
                    <SocialMedia socialMedia={updSocialMedia}/>
                    <button onClick={this.makeFavourite} className={`${styles.favBtn} ${isFavBtnColorDependency}`}><FaHeart/></button>
                </article>
        )
    }
}


function SocialMedia({socialMedia}) {
    return (
        <ul className={styles.socialMediaList}>
            {Object.entries(socialMedia).map(([key, value]) => (
                <li key={key} className={styles.socialMediaItem}>
                    {/*кожен child повинен мати унікалький key для оптимізації роботи з DOM. 
                    React порівнює елементи за їхніми ключами, щоб оновлювати тільки те, що 
                    дійсно змінилося, а не перемальовувати весь список заново.*/}
                    <h3 className={styles.socialMediaItemName}>{key}</h3>
                    <span>{value.toLocaleString('en-US')}</span>
                </li>
            ))}
        </ul>
    )
}

export default UserCard

// key додається до найзовнішнього тегу, який повертається всередині .map().
// key потрібен тільки для React — у звичайному HTML у браузері цей атрибут не відображається.
// Пропси key не можна прочитати всередині самого компонента через props.key (React забирає його для власних потреб).