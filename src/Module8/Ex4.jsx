import React from 'react';

function Ex4({ product }) {
  return (
    <div>
      <table border={2}>
        <thead>
          <tr>
            <th>ID</th>
            <th>P Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Count</th>
            <th>Image</th>
          </tr>
        </thead>

        <tbody>
          {product.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>₹{item.price}</td>
              <td>{item.count}</td>
              <td>
                <img
                  src={item.image}
                  alt={item.name}
                  width="100"
                  height="100"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ex4;