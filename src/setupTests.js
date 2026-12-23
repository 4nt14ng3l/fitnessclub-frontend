import '@testing-library/jest-dom';

// Полифил для TextEncoder/TextDecoder (нужен react-router-dom v7 в jsdom)
import { TextEncoder, TextDecoder } from 'util';
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;