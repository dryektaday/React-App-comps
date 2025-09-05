import Button from './Button';

function App() {
  return (
    <div>
      <div>
        <Button primary outline rounded>
          primary
        </Button>
      </div>
      <div>
        <Button secondary outline>
          Secondary
        </Button>
      </div>
      <div>
        <Button success>success</Button>
      </div>
      <div>
        <Button warning>Warning</Button>
      </div>
      <div>
        <Button danger rounded>
          danger
        </Button>
      </div>
      <div>
        <Button pill rounded>
          See Last But
        </Button>
      </div>
    </div>
  );
}

export default App;
