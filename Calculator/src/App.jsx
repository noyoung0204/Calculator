import { useState,useEffect } from 'react'
import './App.css'

function App() {

  const numberItems = [0,1,2,3,4,5,6,7,8,9]
  const operatorItems = ["+", "-", "*", "/", "="];
  const [connectItems, setConnectItems] = useState("");

  useEffect(() => { // useEffect를 사용하여 dependency array를 connectItems로 설정해놓고 무한로딩 방지
    if(connectItems.includes("=")) {
     const result = (connectItems.split("=")).join("") //문자열을 기준으로 split해서 =을 제외한 배열 반환 후 다시 join함수로 문자열 반환
     setConnectItems(String(eval(result))) // 문자열로 된 코드를 평가하여 실행하는 eval함수로 결괏값 도출후 저장
    }
  }, [connectItems]); 

  const numberList = numberItems.map((number, i) =>
    <button key={i} onClick={() => {
      setConnectItems(connectItems + number)
    }}>{number}</button>
  )

  const operatorList = operatorItems.map((operator, i) => 
    <button key={i} onClick={() => {
      setConnectItems(connectItems + operator)
      if(connectItems[connectItems.length-1] == "+" || connectItems[connectItems.length-1] == "-" || connectItems[connectItems.length-1] == "*" || connectItems[connectItems.length-1] == "/") {
        setConnectItems(connectItems)
      }
      }}>{operator}</button>
    )

  
  return (
    <>
    <div>
      {numberList}
    </div>
    <div>
      {operatorList}
    </div>
    <h1>{connectItems}</h1>  
    </>
  )
}

export default App
