import React from 'react';
import { Button } from '../Components/Button';

export const Home = () => {
    return (
        <>
            <hr />
            <h1>home</h1>
            <Button
                style={{ background: 'tomato', color: 'white' }}
                name={'signup'}
             />
        </>
    );
};