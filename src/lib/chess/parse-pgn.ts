import {Chess} from "chess.js";
export function parsePgn(pgn:string){const game=new Chess();game.loadPgn(pgn);return {fen:game.fen(),headers:game.getHeaders(),moves:game.history()};}
