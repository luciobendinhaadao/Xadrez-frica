import {Chess} from "chess.js";
export function validateFen(fen:string){try{new Chess(fen);return true;}catch{return false;}}
