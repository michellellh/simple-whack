import { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Button,
  Paper,
  AppBar,
  Toolbar,
  Box,
  IconButton,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { motion, useAnimation } from 'framer-motion';

// Built-in Back Icon to avoid library resolution issues
const BackIcon = () => (
    <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
        <path d='M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z' />
    </svg>
);

const faceOptions = ['circle', 'square', 'oval'];
const hairOptions = ['long', 'short', 'bald'];
const eyesOptions = ['normal', 'happy', 'angry'];
const noseOptions = ['small', 'medium', 'large'];
const mouthOptions = ['smile', 'frown', 'neutral'];

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    background: { default: '#121212', paper: '#1e1e1e' },
  },
});

function FeatureSelector({ title, options, selected, onSelect }) {
  return (
    <Box mb={4}>
      <Typography variant='h6' gutterBottom>{title}</Typography>
      <Grid container spacing={1}>
        {options.map((option) => (
          <Grid item key={option}>
            <Button
              variant={selected === option ? 'contained' : 'outlined'}
              onClick={() => onSelect(option)}
              sx={{ borderRadius: '20px', textTransform: 'none', padding: '10px 20px' }}
            >
              {option}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function CharacterDisplay({ features, scale = 1, reactionAnimation = {} }) {
    const { face, hair, eyes, nose, mouth } = features;
    const characterContainerStyle = {
      position: 'relative',
      width: 300 * scale,
      height: 300 * scale,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };
    const faceStyle = {
      width: '100%',
      height: '100%',
      borderRadius: face === 'circle' ? '50%' : (face === 'oval' ? '50% / 60%' : '10%'),
      backgroundColor: '#e0e0e0',
      position: 'relative',
      border: (2 * scale) + 'px solid #90caf9',
      boxShadow: '0 0 ' + (20 * scale) + 'px #90caf9',
      zIndex: 2,
    };
    const hairBackStyle = {
        position: 'absolute',
        top: hair === 'long' ? '-10%' : '-5%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '110%',
        height: hair === 'long' ? '115%' : (hair === 'short' ? '55%' : '0'),
        backgroundColor: '#333',
        borderRadius: hair === 'long' ? (150 * scale) + 'px ' + (150 * scale) + 'px ' + (60 * scale) + 'px ' + (60 * scale) + 'px' : (hair === 'short' ? (150 * scale) + 'px ' + (150 * scale) + 'px 0 0' : '0'),
        zIndex: 1,
    };
    const hairFrontStyle = {
        position: 'absolute',
        top: '-2%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '102%',
        height: '25%',
        backgroundColor: '#333',
        borderRadius: (150 * scale) + 'px ' + (150 * scale) + 'px 0 0',
        zIndex: 3,
        opacity: 0.9,
    };
    const eyeStyle = {
        position: 'absolute',
        top: '35%',
        width: (20 * scale) + 'px',
        height: eyes === 'happy' ? (10 * scale) + 'px' : (eyes === 'angry' ? (20 * scale) + 'px' : (15 * scale) + 'px'),
        backgroundColor: 'black',
        borderRadius: eyes === 'happy' ? '0 0 ' + (10 * scale) + 'px ' + (10 * scale) + 'px' : (eyes === 'angry' ? '0' : '50%'),
    };
    const leftEyeStyle = { ...eyeStyle, left: '25%' };
    const rightEyeStyle = { ...eyeStyle, right: '25%' };
    const noseStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: nose === 'large' ? (30 * scale) + 'px' : (nose === 'medium' ? (20 * scale) + 'px' : (10 * scale) + 'px'),
        height: nose === 'large' ? (30 * scale) + 'px' : (nose === 'medium' ? (20 * scale) + 'px' : (10 * scale) + 'px'),
        backgroundColor: '#c19a6b',
        borderRadius: '50%',
    };
    const mouthStyle = {
        position: 'absolute',
        bottom: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: (50 * scale) + 'px',
        height: mouth === 'smile' ? (20 * scale) + 'px' : (mouth === 'frown' ? (10 * scale) + 'px' : (5 * scale) + 'px'),
        backgroundColor: 'black',
        borderRadius: mouth === 'smile' ? '0 0 ' + (25 * scale) + 'px ' + (25 * scale) + 'px' : (mouth === 'frown' ? (25 * scale) + 'px ' + (25 * scale) + 'px 0 0' : '0'),
    };
  return (
    <motion.div style={characterContainerStyle} animate={reactionAnimation}>
        {hair !== 'bald' && <Box sx={hairBackStyle}></Box>}
        <Box sx={faceStyle}>
            <Box sx={leftEyeStyle}></Box>
            <Box sx={rightEyeStyle}></Box>
            <Box sx={noseStyle}></Box>
            <Box sx={mouthStyle}></Box>
        </Box>
        {hair !== 'bald' && <Box sx={hairFrontStyle}></Box>}
    </motion.div>
  );
}

function HammerScreen({ features, onBack }) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const hammerControls = useAnimation();
    const characterControls = useAnimation();
    useEffect(() => {
        const handleMouseMove = (e) => { setMousePos({ x: e.clientX, y: e.clientY }); };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
    const handleHit = async () => {
        await hammerControls.start({ rotate: -45, transition: { duration: 0.1 } });
        characterControls.start({ scaleY: 0.8, scaleX: 1.2, y: 20, transition: { type: 'spring', stiffness: 500, damping: 10 } });
        await hammerControls.start({ rotate: 0, transition: { duration: 0.2 } });
        characterControls.start({ scaleY: 1, scaleX: 1, y: 0, transition: { type: 'spring', stiffness: 500, damping: 10 } });
    };
    return (
        <Box sx={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'none', overflow: 'hidden', position: 'relative' }} onClick={handleHit}>
            <IconButton onClick={(e) => { e.stopPropagation(); onBack(); }} sx={{ position: 'absolute', top: 20, left: 20, cursor: 'default', zIndex: 10 }}>
                <BackIcon />
            </IconButton>
            <Typography variant='h2' sx={{ mb: 4, pointerEvents: 'none' }}>WHACK HIM!</Typography>
            <CharacterDisplay features={features} scale={1.2} reactionAnimation={characterControls} />
            <motion.div animate={hammerControls} style={{ position: 'fixed', left: mousePos.x, top: mousePos.y, pointerEvents: 'none', zIndex: 100, transformOrigin: 'bottom right' }}>
                <Box sx={{ width: '60px', height: '20px', backgroundColor: '#5d4037', borderRadius: '4px', position: 'absolute', bottom: 0, right: 0, transform: 'translateX(-50%)' }} />
                <Box sx={{ width: '40px', height: '80px', backgroundColor: '#3e2723', borderRadius: '4px', position: 'absolute', bottom: '10px', right: '-10px', border: '2px solid #212121' }} />
            </motion.div>
        </Box>
    );
}

function CharacterBuilder({ features, setFeatures, onNext }) {
  const { face, hair, eyes, nose, mouth } = features;
  return (
    <Container maxWidth='lg' sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper elevation={4} sx={{ p: 4, borderRadius: '20px', backgroundColor: 'background.paper' }}>
            <Typography variant='h2' gutterBottom>Customize</Typography>
            <FeatureSelector title='Face Shape' options={faceOptions} selected={face} onSelect={(val) => setFeatures({...features, face: val})} />
            <FeatureSelector title='Hair Style' options={hairOptions} selected={hair} onSelect={(val) => setFeatures({...features, hair: val})} />
            <FeatureSelector title='Eyes' options={eyesOptions} selected={eyes} onSelect={(val) => setFeatures({...features, eyes: val})} />
            <FeatureSelector title='Nose' options={noseOptions} selected={nose} onSelect={(val) => setFeatures({...features, nose: val})} />
            <FeatureSelector title='Mouth' options={mouthOptions} selected={mouth} onSelect={(val) => setFeatures({...features, mouth: val})} />
            <Button variant='contained' fullWidth size='large' sx={{ mt: 2, borderRadius: '30px', py: 2, fontSize: '1.2rem' }} onClick={onNext}>Done! Let's Whack!</Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper elevation={4} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', backgroundColor: 'background.paper', borderRadius: '20px' }}>
            <Typography variant='h4' gutterBottom>Preview</Typography>
            <CharacterDisplay features={features} />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

function App() {
  const [screen, setScreen] = useState('builder');
  const [features, setFeatures] = useState({ face: faceOptions[0], hair: hairOptions[0], eyes: eyesOptions[0], nose: noseOptions[0], mouth: mouthOptions[0] });
  return (
    <ThemeProvider theme={theme}>
        <Box sx={{ flexGrow: 1, backgroundColor: 'background.default', minHeight: '100vh' }}>
            <AppBar position='static' color='transparent' elevation={0}><Toolbar><Typography variant='h1' component='div' sx={{ flexGrow: 1, textAlign: 'center', py: 2 }}>Character Builder</Typography></Toolbar></AppBar>
            {screen === 'builder' ? <CharacterBuilder features={features} setFeatures={setFeatures} onNext={() => setScreen('hammer')} /> : <HammerScreen features={features} onBack={() => setScreen('builder')} />}
        </Box>
    </ThemeProvider>
  );
}
export default App;