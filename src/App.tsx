import classes from './App.module.css'

function App() {
  return (
    <div className={`${classes.app}`}>
      <div className={`${classes.header}`}>
        <div>
          <h1>Local ipsum generator</h1>
          <p>
            Generate your lorem ipsum content, all on-device.
          </p>
        </div>
      </div>
      <div className={`${classes.controls} ${classes.panel}`}>
        <div>
          <input type='radio' name='size' value='small' id='small'></input>
          <label htmlFor='small'>S</label>
          <input type='radio' name='size' value='medium' id='medium'></input>
          <label htmlFor='medium'>M</label>
          <input type='radio' name='size' value='large' id='large'></input>
          <label htmlFor='large'>L</label>
        </div>
        <div>
          <div>
            <button>h1</button>
            <button>h2</button>
            <button>h3</button>
            <button>h4</button>
          </div>
          <div>
            <button>p</button>
            <button>ul</button>
            <button>ol</button>
            <button>blockquote</button>
          </div>
        </div>
      </div>
      <div className={`${classes.output} ${classes.panel}`}>
        Output
      </div>
    </div>
  )
}

export default App
