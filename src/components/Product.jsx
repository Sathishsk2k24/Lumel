import React from 'react'

export const Product = ({data, handleAllocationPer , handleAllocationVal}) => {
  return (
    data.children.map((product) => {
                  return (
                    <tr key={product.id}>
                      <td>--{product.label}</td>
                      <td>{product.value}</td>
                      <td>
                        <input type="number" id={product.label}></input>
                      </td>
                      <td>
                        <button
                          onClick={() => handleAllocationPer(product.label)}
                        >
                          Allocation %
                        </button>
                      </td>
                      <td>
                        <button onClick={()=>handleAllocationVal(product.label)}>Allocation val</button>
                      </td>
                      <td>{!product.variance ? 0 : product.variance}%</td>
                    </tr>
                  );
                })
  )
}
