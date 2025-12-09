import './style.css';
import { setupCounter } from './counter.js';

const counterButton = document.querySelector('#counter');
const counterDisplay = document.querySelector('#counterValue');

setupCounter(counterButton, counterDisplay);
