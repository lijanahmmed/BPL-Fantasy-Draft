import logo from '../../assets/logo.png'
import banner from '../../assets/banner-main.png'
import coin from '../../assets/coin.png'

const Header = ({balance, claimCoin}) => {


    return (
        <div className='mx-auto w-10/12 mt-4'>
           <nav className='flex justify-between sticky top-0 bg-opacity-50'>
           <div>
                <img src={logo} alt="" />
            </div>
            <div className='flex gap-5 items-center text-center'>
                <ul className='hidden md:block md:flex gap-5'>
                    <li>Home</li>
                    <li>Fixture</li>
                    <li>Teams</li>
                    <li>Schedule</li>
                </ul>
                <ul>
                <li className='border p-3 font-bold ml-5 flex gap-2 items-center text-center'>
                    <span>{balance} coin</span>
                    <img src={coin} alt="" />
                </li>
                </ul>
            </div>
           </nav>
           <section className='bg-cover bg-no-repeat rounded-3xl text-center items-center mt-10'
           style={{
            backgroundImage: 'url(https://i.ibb.co.com/cTwCxSv/bg-main-banner.jpg)',
           }} >
            <div className='text-center items-center space-y-4 py-10 mx-auto w-10/12'>
                <div className='flex justify-center'>
                <img src={banner} alt="" />
                </div>
            <h1 className='text-3xl md:5xl font-bold md:font-extrabold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-xl'>Beyond Boundaries Beyond Limits</p>
            <button onClick={claimCoin} className='btn bg-yellow-300 text-black font-bold border p-4 rounded-xl'>Claim Free Credit</button>
            </div>

           </section>
        </div>
    );
};

export default Header;