import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [lastValue, setLastValue] = useState(null)
  const [previousOperation, setPreviousOperation] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

    const deleteValue = () => {
    const prev = display.slice(0, -1)
    setDisplay(prev)
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const performOperation = (nextOperation) => {

    const inputValue = parseFloat(display)

    console.log('enter performOperation', previousValue, previousOperation, inputValue, operation, lastValue)

    if (operation === "=") {
      const newValue = calculate(inputValue, lastValue, previousOperation)
      setDisplay(String(newValue))
      return
    }

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
      setLastValue(inputValue)
      setPreviousOperation(operation)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)

      console.log('exit performOperation', previousValue, previousOperation, inputValue, lastValue)
    
  }

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - modalPosition.x,
      y: e.clientY - modalPosition.y
    })
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    
    setModalPosition({ x: newX, y: newY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragStart])

  const calculate = (firstValue, secondValue, operation) => {
    console.log('calculate', firstValue, secondValue, operation)
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '*':
        return firstValue * secondValue
      case '/':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  return (
    <div className="app">
      <button className="open-modal-btn" onClick={() => setIsModalOpen(true)}>
        Open Calculator
      </button>

      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div 
            className="modal-dialog" 
            onClick={(e) => e.stopPropagation()}
            style={{
              transform: `translate(${modalPosition.x}px, ${modalPosition.y}px)`,
              cursor: isDragging ? 'grabbing' : 'default'
            }}
          >
            <div 
              className="modal-header"
              onMouseDown={handleMouseDown}
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
              <h2>Calculator</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="calculator">
                <div className="calculator-display">{display}</div>
                
                <div className="calculator-buttons">
                  <button className="button clear" onClick={deleteValue}>D</button>
                  <button className="button clear" onClick={clear}>AC</button>
                  <button className="button operator" onClick={() => performOperation('%')}>%</button>
                  <button className="button operator" onClick={() => performOperation('/')}>/</button>

                  <button className="button number" onClick={() => inputNumber(7)}>7</button>
                  <button className="button number" onClick={() => inputNumber(8)}>8</button>
                  <button className="button number" onClick={() => inputNumber(9)}>9</button>
                  <button className="button operator" onClick={() => performOperation('*')}>×</button>

                  <button className="button number" onClick={() => inputNumber(4)}>4</button>
                  <button className="button number" onClick={() => inputNumber(5)}>5</button>
                  <button className="button number" onClick={() => inputNumber(6)}>6</button>
                  <button className="button operator" onClick={() => performOperation('-')}>−</button>
                  
                  <button className="button number" onClick={() => inputNumber(1)}>1</button>
                  <button className="button number" onClick={() => inputNumber(2)}>2</button>
                  <button className="button number" onClick={() => inputNumber(3)}>3</button>
                  <button className="button equals" onClick={() => performOperation('+')}>+</button>
                  
                  <button className="button number" onClick={() => performOperation('+/-')}>+/-</button>
                  <button className="button number" onClick={() => inputNumber(0)}>0</button>
                  <button className="button decimal" onClick={inputDecimal}>.</button>
                  <button className="button equals" onClick={() => performOperation('=')}>=</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App