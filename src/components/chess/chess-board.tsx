 "use client";
import {useState} from "react";
import {Chess} from "chess.js";
import {Chessboard} from "react-chessboard";
export function ChessBoard(){const [game,setGame]=useState(new Chess());function move(from:string,to:string){const next=new Chess(game.fen());try{next.move({from,to,promotion:"q"});setGame(next);}catch{return false;}return true;}return <div style={{maxWidth:480}}><Chessboard position={game.fen()} onPieceDrop={move}/><button onClick={()=>setGame(new Chess())}>Reiniciar partida</button></div>;}
