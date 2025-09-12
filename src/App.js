import Dropdown from './components/Dropdown';
import { useState } from 'react';

function App() {
  const [selection, setSelection] = useState(null);

  const handleSelect=(option)=>{
    setSelection(option);
  };

  const options=[
  { value: 'red', label: 'Red' },
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' }
  ]

const myFunction=(options,selected)=>{
  if(selected){
    return 'No item is selected';  
  }
  return selected.label;
}

  return (
    <div>
      <Dropdown value={selection} options={options} onSelect={handleSelect} />
    </div>
  );
}

export default App;