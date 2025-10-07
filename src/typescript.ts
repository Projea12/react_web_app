const background: string  = ""
const numberTxt: number = 0

//Javascript
const jsbackground= "";


//functions
export function calculateTotal(
    price: number,
    quantity: number,
    discount: number, 
): number {
    return price * quantity * (1- discount)
}

function createMessage (name:string, a: number, b: number):string {
    return `${name} scored ${a+b}`
}

//union
let userId: string | number;
userId = "user_42";
userId = 42;


export function getTicketInfo(id: string | number) {
    if(typeof id === "string") {
        id.toLowerCase()
    }
    
}