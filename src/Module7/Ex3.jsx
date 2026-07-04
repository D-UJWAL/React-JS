import React from 'react'
import './style.css'

function Ex3() {
    const hotelMenu = [
  {
    category: "Breakfast",
    items: [
      {
        name: "Idli",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300"
      },
      {
        name: "Dosa",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300"
      },
      {
        name: "Poori",
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300"
      },
      {
        name: "Upma",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300"
      }
    ]
  },
  {
    category: "Lunch",
    items: [
      {
        name: "Veg Biryani",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=300"
      },
      {
        name: "Meals",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300"
      },
      {
        name: "Fried Rice",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300"
      },
      {
        name: "Paneer Curry",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300"
      }
    ]
  }
];
  return (
    <div className='body'>
      <div className='bb'>
  {hotelMenu.map((menu, index) => (
    <div key={index}>
      <h2>{menu.category}</h2>

      {menu.items.map((item, i) => (
        <div key={i}>
          <h4>{item.name}</h4>
          <img
            src={item.image}
            alt={item.name}
            width="200"
            height="150"
          />
        </div>
      ))}
    </div>
  ))}
</div>
    </div>
  )
}

export default Ex3