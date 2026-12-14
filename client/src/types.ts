export type Timeline = { id:string; chapter:string; title:string; period:string; club:string; location:string; description:string; moments:string[]; source:string };
export type Award = { id:string; name:string; date:string; season:string; club:string; type:'team'|'individual'; description:string; source:string };
export type Trophy = { name:string; count:number; club:string; years:string; source:string };
export type Video = { title:string; category:string; year:number; source:string; url:string; note:string };
export type Interview = { title:string; date:string; outlet:string; language:string; summary:string; url:string };
