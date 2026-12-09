export type ChessLevel="beginner"|"club"|"candidate_master"|"fide_master"|"international_master"|"grandmaster"|"organizer"|"other";
export interface Profile{id:string;username:string;full_name:string;country_code:string;city:string|null;club:string|null;chess_level:ChessLevel;bio:string|null;avatar_url:string|null;preferred_language:"pt"|"en"|"fr";created_at:string;updated_at:string}
export interface Post{id:string;author_id:string;content:string;pgn:string|null;fen:string|null;country_code:string|null;created_at:string;updated_at:string}
