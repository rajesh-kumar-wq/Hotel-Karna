import { useState } from 'react'
import './Menu.css'

const menuData = {
  veg: [
    { name: 'Ghee Roast Dosa', desc: 'Crisp dosa finished with a ladle of pure ghee', price: '60' },
    { name: 'Paneer Butter Masala', desc: 'Cottage cheese in a slow-cooked tomato gravy', price: '140' },
    { name: 'Veg Meals (Full)', desc: 'Rice, sambar, rasam, poriyal, curd, papad', price: '110' },
    { name: 'Filter Coffee', desc: 'Old-style decoction, frothed by hand', price: '20' },
  ],
  nonveg: [
    { name: 'Chicken Chukka', desc: 'Dry-roasted chicken with curry leaf and pepper', price: '180' },
    { name: 'Mutton Kuzhambu', desc: 'Slow-cooked mutton gravy, ground masala', price: '220' },
    { name: 'Fish Fry (Nethili)', desc: 'Anchovies marinated and shallow fried', price: '150' },
    { name: 'Egg Biryani', desc: 'Seeraga samba rice, boiled egg, fried onions', price: '120' },
  ],
}

function Menu() {
  const [active, setActive] = useState('veg')

  return (
    <section className="menu" id="menu">
      <div className="menu__inner">
        <p className="menu__eyebrow">Today's Counter</p>
        <h2 className="menu__title">What's Cooking</h2>

        <div className="menu__tabs" role="tablist">
          <button
            role="tab"
            aria-selected={active === 'veg'}
            className={`menu__tab menu__tab--veg ${active === 'veg' ? 'is-active' : ''}`}
            onClick={() => setActive('veg')}
          >
            Veg
          </button>
          <button
            role="tab"
            aria-selected={active === 'nonveg'}
            className={`menu__tab menu__tab--nonveg ${active === 'nonveg' ? 'is-active' : ''}`}
            onClick={() => setActive('nonveg')}
          >
            Non-Veg
          </button>
        </div>

        <div className="menu__grid">
          {menuData[active].map((item) => (
            <article className="token" key={item.name}>
              <div className={`token__mark token__mark--${active}`} aria-hidden="true" />
              <div className="token__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              <div className="token__stub">
                <span className="token__price">₹{item.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
