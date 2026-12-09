
const nameRegex = /^[A-Za-z ]{3,}$/;
// Email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const addressRegex = /^[A-Za-z0-9\s,.'-]{5,50}$/;
export interface CheckOutData {
  fullName: string;
  email: string;
  address: string;
}
export const validateCheckOut=(data:CheckOutData)=>{
    return{
        fullname:nameRegex.test(data.fullName.trim()),
        email:emailRegex.test(data.email.trim()),
        address:addressRegex.test(data.address.trim())
    }
}