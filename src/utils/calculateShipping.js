const calculateShipping=(cartTotal,cartLength)=>{
  if(cartLength === 0){
    return 0;
  }
  return cartTotal >= 100 ? 0 : 10;
}
export default calculateShipping;