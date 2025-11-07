import { useState } from 'react';
import { Response } from '../utils/MockResponse';
import { Product } from './Product';
const ProductList = () => {
  const [mockData, setMockData] = useState(Response.rows);

  let calculateVariance = (mockData) => {
    return mockData.map((data) => {
        data.prevPerValue = data.prevPerValue ? data.prevPerValue : data.value;
        data.value = calculateProductTotal(data);
        data.variance = (((data.value - data.prevPerValue)/data.prevPerValue)*100).toFixed(2);
        data.children.map((child) => {
           child.prevPerValue = child.prevPerValue ? child.prevPerValue : child.value;
            child.variance = (((child.value - (child.prevPerValue ? child.prevPerValue :  0))/child.prevPerValue)*100).toFixed(2);
        });
      return data;
    });
  }
  let handleAllocationPer = (id) => {
    let res = mockData.map((data) => {
      let inputDOM = document.getElementById(id);
      let inputVal = parseInt(inputDOM.value);
      inputDOM.value = '';
      data.prevPerValue = 0;
      if (data.label == id) {
        data.prevPerValue = data.value;
        data.value = data.value + inputVal/100*data.value;
      } else {
        data.children.map((child) => {
          if (child.label == id) {
            child.prevPerValue = child.value;
            child.value =
              child.value + inputVal/100*child.value;
          }
        });
      };
      return data;
    });
    res = calculateVariance(res);
    setMockData(res);
  };
  let handleAllocationVal = (id) => {
        let res = mockData.map((data) => {
      let inputDOM = document.getElementById(id);
      let inputVal = parseInt(inputDOM.value);
      inputDOM.value = '';
      if (data.label == id) {
        data.prevValue = data.value;
        data.value = inputVal;
      } else {
        data.children.map((child) => {
          if (child.label == id) {
            child.prevValue = child.value;
            child.value = inputVal;
          }
        });
      };
      return data;
    });
     res = calculateVariance(res);
        setMockData(res);
  }
  let calculateProductTotal = (data) => {
    return data.children.reduce((acc,curr)=>{acc=acc+curr.value;return acc},0)
  }
  return (
    <div className="main-container">
      <table className="table-container">
        <thead>
          <tr>
            <th>Label</th>
            <th>Value</th>
            <th>Input</th>
            <th>Allocation % </th>
            <th>Allocation Val</th>
            <th>Variance %</th>
          </tr>
        </thead>
          {mockData.map((data) => {
            return (
              <tbody key={data.id}>
                <tr >
                  <td>{data.label} </td>
                  <td>{calculateProductTotal(data)}</td>
                  <td>
                    <input type="number" id={data.label}></input>
                  </td>
                  <td>
                    <button onClick={() => handleAllocationPer(data.label)}>
                      Allocation %
                    </button>
                  </td>
                  <td>
                    <button onClick={()=>handleAllocationVal(data.label)}>Allocation val</button>
                  </td>
                  <td>{!data.variance ? 0 : data.variance}%</td>
                </tr>
                <Product data={data} handleAllocationPer={handleAllocationPer} handleAllocationVal = {handleAllocationVal}/>
              </tbody>
            );
          })}
      </table>
    </div>
  );
};

export default ProductList;
