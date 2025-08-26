import {createContext} from 'react';
import PropTypes from 'prop-types'
import { assets } from '../../assets/assets';




export const StoreContext = createContext(null);

const StoreContextProvider= (props)=>{
    const contextValue= {
        assets



       
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )


    
}
StoreContextProvider.PropTypes ={
    children:PropTypes.node.isRequired,
};

export default StoreContextProvider;