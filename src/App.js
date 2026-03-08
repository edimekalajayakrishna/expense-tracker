import React from 'react';
import Details from './components/Details/Details';
import { Grid } from '@material-ui/core';
import useStyles from './styles';
import Main from './components/Main/Main';
import { PushToTalkButton, PushToTalkButtonContainer } from '@speechly/react-ui';

function App() {
    const classes = useStyles();
    return (
        <div>
            <Grid className={classes.grid} container spacing={3} alignItems="flex-start" justify="center" style={{ height: 'auto', minHeight: '90vh', padding: '20px' }} >
                <Grid item xs={12} md={6} className={classes.main}>
                    <Main />
                </Grid>
                <Grid item xs={12} md={6}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Details title="Income" />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Details title="Expense" />
                        </Grid>
                    </Grid>
                </Grid>
                <PushToTalkButtonContainer >
                    <PushToTalkButton />
                </PushToTalkButtonContainer>
            </Grid>
        </div>
    );
}

export default App;







