import {useEffect, useState} from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const InputField = ({type,placeholder,name,handleChange,address})=>(
    <input className='w-full px-2 py-2.5 border border-1.5 border-primary-dull rounded outline-none focus:border-black transition mb-4 bg-white'
     type={type}
     placeholder={placeholder}
     name={name}
     value={address[name]}
     onChange={handleChange}
     required
    />
)

const AddAddress = () => {

    const {axios,user,navigate} = useAppContext();

    const [address, setAddress] = useState({
        firstName: '',
        lastName: '',
        email:'',
        phone: '',
        street: '',
        city: '',
        state: '',
        country: '',
        zipCode: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddress((prevAddress) => ({
            ...prevAddress,
            [name]: value
        }));
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            const {data} = await axios.post('/api/address/add',{address})
            if(data.success){
                toast.success(data.message)
                navigate('/cart')
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        if(!user){
            navigate('/cart')
        }
    },[])

  return (
    <div className='mt-16 pb-16'>
        <p className='text-2xl md:text-3xl text-white'>Add Shipping <span className='font-semibold text-white'>Address</span></p>
        <div className='flex flex-col-reverse md:flex-row justify-between mt-10 '>
            <div>
                <form onSubmit={onSubmitHandler}>
                    <div className='grid grid-cols-2 gap-4'> 
                        <InputField handleChange={handleChange} type='text' name='firstName' address={address} placeholder='First Name' />
                        <InputField handleChange={handleChange} type='text' name='lastName' address={address} placeholder='Last Name' />
                    </div>
                    <InputField handleChange={handleChange} type='email' name='email' address={address} placeholder='Email address' />
                    <InputField handleChange={handleChange} type='text' name='street' address={address} placeholder='Street' />
                    <div className='grid grid-cols-2 gap-4'> 
                        <InputField handleChange={handleChange} type='text' name='city' address={address} placeholder='City' />
                        <InputField handleChange={handleChange} type='text' name='state' address={address} placeholder='State' />
                    </div>
                    <div className='grid grid-cols-2 gap-4'> 
                        <InputField handleChange={handleChange} type='number' name='zipcode' address={address} placeholder='ZipCode' />
                        <InputField handleChange={handleChange} type='text' name='country' address={address} placeholder='Country' />
                    </div>
                    <InputField handleChange={handleChange} type='text' name='phone' address={address} placeholder='Phone ' />

                    <button className='w-full bg-primary text-white font-medium py-3 rounded-md hover:bg-primary-dull transition cursor-pointer border border-2 border-green' type='submit'>
                        Save Address
                    </button>
                </form>
            </div>
            <img className='md:mr-16 mb-16 md:mt-0 ' src={assets.add_address_iamge} alt="add address" />
        </div>
    </div>
  )
}

export default AddAddress