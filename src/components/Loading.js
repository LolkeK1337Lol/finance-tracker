import React from 'react';

function Loading() {
    return ( <
        div style = {
            {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '200px',
                color: '#666'
            }
        } >
        <
        div style = {
            {
                textAlign: 'center'
            }
        } >
        <
        div style = {
            {
                width: '40px',
                height: '40px',
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #1976d2',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 10px'
            }
        } > < /div> <
        p > Loading... < /p> < /
        div > <
        /div>
    );
}

export default Loading;