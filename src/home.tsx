const bootupMessage: string = "Jay ";
console.log(bootupMessage);



export  function calculatorTotal (
    price: number,
    quantity: number,
    discount: number,
):  number {
    return price* quantity*(1- discount);
}


function validateOrder(order: any): 200| 400| 500 {
    if (!order) return 400;
    if(order.total < 0) return 400;
    if(order.items?.length === 0) return 400;
    if(!order.paymentInfo) return 500;
    if(order.customer?.status === "banned") return 400;
    if(order.paymentInfo.tokenExpired) return 500;
    if(order.total > 10000) return 500;

    return 200;
}

export function getVersion(): string {
    return "1.0.0";
}


export function combinePrompts(systemPrompt: string, userPrompt: number) {
 return `${systemPrompt}\n${userPrompt}`
}