export class Product{
    constructor(
        public productId:number,
        public productName:string,
        public unitsInStock:number,
        public unitPrice:number,
        public discontinued:boolean,
        public categoryId:number
    ){}
}