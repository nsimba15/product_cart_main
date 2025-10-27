import { useEffect, useState } from "react";
import data from "../data.json";
import { images } from "../images";
function App() {
  const [dados, setDados] = useState([])
  const [outros, setOutros] = useState([]);
  const [modal, setModal] = useState(false)
  const [count, setCount] = useState(1);
  
  function showId(id){
    setCount(id - 1)
  }

  useEffect(()=>{
    setDados(data)
  }, [])

  return (
    <>
      {
        modal ? <Slider count={count} setCount={setCount} setModal={setModal} /> :
      <div className="container grid grid-cols-3 gap-8">
        <div className=" desserts-cart col-span-2">
          <h2 className="text-3xl font-bold capitalize mb-4">desserts</h2>
          <div className="products grid grid-cols-3 gap-6">
            {dados.map((products) => (
              <Product
                products={products}
                key={products.id}
                setOutros={setOutros}
                setModal={setModal}
                showId={showId}
              />
            ))}
          </div>
        </div>
        <div className="carts">
          <div className="carts bg-(--Rose-50) px-8 py-6 rounded-xl">
            <h3 className="text-(--Red) text-xl font-bold capitalize ">
              your cart ({outros.length})
            </h3>
            {/* se existir cart ou não */}

            <div className="cart-product">
              <div className="first">
                {outros.length === 0 ? (
                  <CartNull />
                ) : (
                  <CartProducts outros={outros} setOutros={setOutros} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      }
    </>
  );
}

function CartNull() {
  return (
    <div className="flex flex-col gap-5 items-center text-md text-(--Rose-500) font-semibold p-6">
      <img src="/assets/images/illustration-empty-cart.svg" alt="" />
      <p>Your add items will apear here!</p>
    </div>
  );
}

export default App;

function Slider({count, setCount, setModal}){

  function nextSlider(){
    (count === images.length-1) ? setCount(0) : setCount(count + 1)
  }

  function prevSlider(){
    (count === 0) ? setCount(images.length - 1) : setCount(count - 1)
  }


  return(
    <div className="w-full bg-(--Rose-300) h-screen fixed left-0 top-0 right-0 bottom-0 z-40 flex justify-center items-center">
      <img src="/assets/images/icon-remove-item.svg" className="absolute top-8 cursor-pointer bg-amber-50 hover:bg-amber-900 transition-colors duration-300 p-2 rounded-full right-8.5" onClick={() =>setModal(false)} /> 
      <div className="flex items-start gap-1">
        <div className="grid grid-cols-2 w-30 gap-1">
          {images.map((images, i)=> <img src={images.image} alt="cakes images" key={i} onClick={()=>setCount(i)} className={`rounded-sm shadow-xl cursor-pointer transition-all duration-300 ${i === count ? 'grayscale' : ''}`}  />)}
        </div>
        <div className="relative">
          <div className="overflow-hidden w-120 h-120 ">
            <div className="flex transition-all duration-300 relative" style={{transform:`translateX(-${count*100}%)`}}>
              {
                images.map((i, index)=> <img src={i.image} alt="cakes images" key={index} className="shadow-lg rounded-md" />)
              }
            </div>
          </div>
          <button onClick={prevSlider} className="bg-amber-100 opacity-60 hover:opacity-100 hover:bg-amber-50 shadow-lg rounded-full px-3 py-2 absolute left-2  bottom-[50%] cursor-pointer">&larr;</button>  
          <button onClick={nextSlider} className="bg-amber-100 opacity-60 hover:opacity-100 shadow-lg hover:bg-amber-50 rounded-full px-3 py-2 bottom-[50%] absolute right-2 cursor-pointer">&rarr;</button>
        </div>
      </div>
    </div>
  )
}

function Product({ products, setOutros, setModal, showId }) {
  const [click, setClick] = useState(false);

  function handleClick() {
    setClick(true);
    setOutros((prev) => [...prev, products]);
  }



  return (
    <div className="product">
      <div className="img rounded-xl relative shadow-lg">
        <img
          src={products.image.desktop}
          alt="cake image"
          className="image-product w-full rounded-xl cursor-pointer"
          onClick={() => {
            setModal(true)
            setClick(false)
            showId(products.id)
            }
          }
        />
        {!click ? <Button handleClick={handleClick} /> : <ButtonClick />}
      </div>
      <div className="text flex flex-col gap-0.5 mt-6">
        <p className="text-(--Rose-400) font-semibold text-sm  ">
          {products.category}
        </p>
        <p className="text-(--Rose-900) font-semibold text-sm capitalize">
          {products.name}
        </p>
        <p className="text-(--Red) font-semibold text-sm ">${products.price}</p>
      </div>
    </div>
  );
}

function Button({ handleClick }) {
  return (
    <button
      onClick={handleClick}
      className="btn hover:text-(--Red) hover:border-(--Red) hover:transition-colors w-(--large)"
    >
      <img src="/assets/images/icon-add-to-cart.svg" alt="" className="icon" />
      <span className="add">add to cart</span>
    </button>
  );
}

// function Loader(){
//   return(
//     <div className="loader"></div>
//   )
// }

function ButtonClick() {
  const [count, setCount] = useState(1);


  function handleIncrement() {
    setCount((count)=> count + 1);
  }

  function handleDecrement() {
    (count > 0) ? setCount((count)=> count - 1) : setCount(0);
  }

  return (
    <button className="btn bg-(--Red) text-(--Rose-50) justify-between w-(--large) border border-(--Red)">
      <img
        src="/assets/images/icon-decrement-quantity.svg"
        alt="icon decrement"
        onClick={handleDecrement}
        className="icon"
      />
      <span className="add">{count}</span>
      <img
        src="/assets/images/icon-increment-quantity.svg"
        alt="icon increment"
        onClick={handleIncrement}
        className="icon"
      />
    </button>
  );
}

function CartProducts({ outros, count, setOutros }) {

  function handleOnDelete(id) {
    setOutros((item) => item.filter((items) => items.id !== id));
  }

  return (
    <div>
      {outros.map((e) => (
        <div
          className="top flex justify-between items-center border-b border-gray-200 py-4"
          key={e.id}
        >
          <div className="">
            <p className="text-sm text-(--Rose-900) font-semibold capitalize">
              {e.name}
            </p>
            <div className="text-sm flex gap-4 mt-2">
              <p className="text-(--Red)">{count}x</p>
              <p>
                <span className="current-price text-(--Rose-300)">
                  @${e.price}
                </span>
                <span className="current-price ml-2 text-(--Rose-500) ">
                  ${+e.price * count}
                </span>
              </p>
            </div>
          </div>
          <img
            src="/assets/images/icon-remove-item.svg"
            alt="icon remove"
            className="w-4 p-0.5 cursor-pointer border border-(--Rose-400) rounded-full"
            onClick={() => handleOnDelete(e.id)}
          />
        </div>
      ))}

      <div className="total flex items-center justify-between py-6">
        <p className="text-sm text-(--Rose-500) font-semibold capitalize ">
          order total
        </p>
        <p className="text-xl font-bold">$46.50</p>
      </div>
      <Carbon />
      <button className="capitalize bg-(--Red) text-white text-sm w-full py-3 rounded-full hover:bg-(--RedHover) cursor-pointer transition-colors">
        confirm order
      </button>
    </div>
  );
}

function Carbon() {
  return (
    <div className="bg-(--Rose-100) rounded-md p-3 text-sm text-(--Rose-500) mb-5">
      <div className="flex items-center gap-2 justify-center ">
        <img
          src="/assets/images/icon-carbon-neutral.svg"
          alt="icon carbon-neutral"
        />
        <p>
          This is a
          <span className="text-(--Rose-900) font-semibold">
            carbon-neutral
          </span>
          delivery
        </p>
      </div>
    </div>
  );
}

// function OrderConfirmed({ outros }) {
//   return (
//     <div className="w-full bg-blue-950 absolute top-0 left-0 h-full z-10 flex flex-col justify-center items-center">
//       <div className="py-4 w-md bg-amber-50 p-3 rounded-2xl">
//         {outros.map((e) => (
//           <div
//             className="top flex justify-between items-center border-b border-gray-200 "
//             key={e.id}
//           >
//             <div className="">
//               <p className="text-sm text-(--Rose-900) font-semibold capitalize">
//                 {e.name}
//               </p>
//               <div className="text-sm flex gap-4 mt-2">
//                 <p className="text-(--Red)">{1}x</p>
//                 <p>
//                   <span className="current-price text-(--Rose-300)">
//                     @${e.price}
//                   </span>
//                   <span className="current-price ml-2 text-(--Rose-500) ">
//                     ${+e.price * 1}
//                   </span>
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



