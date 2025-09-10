import Button from '../components/Button';
import { GoBell, GoArchive } from 'react-icons/go';

function ButtonPage() {
  const handleclick = () => {
    console.log('Click');
  };

  return (
    <div className="p-10 flex flex-col gap-4">
      <div>
        <Button onClick={handleclick} className="mb-3" primary outline rounded>
          <GoArchive />
          primary
        </Button>
      </div>
      <div>
        <Button className="mb-3" secondary outline>
          <GoBell className="mr-4" />
          Secondary
        </Button>
      </div>
      <div>
        <Button className="mb-3" success>
          <GoBell className="mr-5" />
          success
        </Button>
      </div>
      <div>
        <Button className="mb-3" warning>
          <GoBell />
          Warning
        </Button>
      </div>
      <div>
        <Button danger rounded>
          <GoBell />
          danger
        </Button>
      </div>
    </div>
  );
}

export default ButtonPage;
