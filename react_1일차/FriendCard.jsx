// FavoriteFood.jsx
import React from 'react';

export function FriendCard(props) {
    return (
        <div>
            <h3>이름 : {props.name}</h3>
            <p>MBTI : {props.mbti}</p>
            <p>취미 : {props.hobby}</p>
        </div>
    )
}