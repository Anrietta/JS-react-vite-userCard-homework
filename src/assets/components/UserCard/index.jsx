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
        // з вихідного обєкта юзера)
        const updSocialMedia = {
            ...socialMedia,
            followers: followers
        }

        return (
            <article className={gender === 'male' ? 'genderShadowBlue' : 'genderShadowPink'}>
                <div>
                    <img src={avatarImg} alt={`${firstName} ${lastName}`} style={{width: '320px'}}/>
                    <h2>{`${firstName} ${lastName}`}</h2>
                    <p>{nickName}</p>
                </div>
                <button onClick={this.incrementFollowers} className={`rounded ${gender === 'male' ? 'genderBlue' : 'genderPink'}`}>+</button>
                <SocialMedia socialMedia={updSocialMedia}/>
                <button onClick={this.makeFavourite} className={this.state.isFavourite ? 'gold' : 'grey'}><FaHeart/></button>
            </article>
        )
    }
}


function SocialMedia({socialMedia}) {
    return (
        <ul>
            {Object.entries(socialMedia).map(([key, value]) => (
                <li key={key}>
                    {/*кожен child повинен мати унікалький key для оптимізації роботи з DOM. 
                    React порівнює елементи за їхніми ключами, щоб оновлювати тільки те, що 
                    дійсно змінилося, а не перемальовувати весь список заново.*/}
                    <h3 style={{textTransform: 'capitalize'}}>{key}</h3>
                    <span>{value}</span>
                </li>
            ))}
        </ul>
    )
}

export default UserCard

// key додається до найзовнішнього тегу, який повертається всередині .map().
// key потрібен тільки для React — у звичайному HTML у браузері цей атрибут не відображається.
// Пропси key не можна прочитати всередині самого компонента через props.key (React забирає його для власних потреб).