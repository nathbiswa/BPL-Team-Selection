import React, { use } from 'react';
import AvailablePlayers from '../AvailablePlayer/AvailablePlayers';

const Players = ({playerPromise}) => {
    
    // console.log(playerPromise);
    const PlayersData = use(playerPromise);
    console.log(PlayersData)
    return (
        <div className='container mx-auto'>
            <AvailablePlayers PlayersData={PlayersData}/>
        </div>
    );
};

export default Players;