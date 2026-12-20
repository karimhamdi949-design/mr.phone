export type Product={id:string;title:string;price:number;oldPrice?:number;image:string;category:string;storeName:string;storeId:string;condition:'new'|'used'|'refurbished';rating:number;views:number;specs:Record<string,string>;description:string;isFeatured?:boolean};
export type Store={id:string;name:string;city:string;wilaya:string;rating:number;reviews:number;verified:boolean;products:number};
export type TechRequest={id:string;title:string;budget:number;city:string;offers:number;status:'open'|'closed';description:string;createdAt:string};
