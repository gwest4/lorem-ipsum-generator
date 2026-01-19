import classes from './App.module.css'

function App() {
  return (
    <div className={`${classes.app}`}>
      <div className={`${classes.header} ${classes.panel}`}>
        <div>
          <h1>Lorem ipsum generator</h1>
          <p>
            Generate your lorem ipsum content here.
          </p>
        </div>
      </div>
      <div className={`${classes.controls} ${classes.panel}`}>
        <div>
          <input type='radio' name='size' value='small' id='small'></input>
          <label htmlFor='small'>small</label>
          <input type='radio' name='size' value='medium' id='medium'></input>
          <label htmlFor='medium'>medium</label>
          <input type='radio' name='size' value='large' id='large'></input>
          <label htmlFor='large'>large</label>
        </div>
        <div>
          <button>&lt;p&gt;</button>
          <button>&lt;h1&gt;</button>
          <button>&lt;h2&gt;</button>
          <button>&lt;h3&gt;</button>
          <button>&lt;h4&gt;</button>
          <button>&lt;ul&gt;</button>
          <button>&lt;ol&gt;</button>
        </div>
      </div>
      <div className={`${classes.output} ${classes.panel}`}>
        Output
      </div>
    </div>
  )
}

export default App
