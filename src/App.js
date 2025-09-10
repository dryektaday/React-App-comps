import Button from './components/Button';
import { GoBell, GoArchive } from 'react-icons/go';
import Accordion from './components/Accordion';

function App() {
  const items = [
    {
      id: '4hfjkdj',
      label: '1-Can I use React on a project?',
      content:
        'The Python Package Index (PyPI) is a repository of software for the Python programming language.The Python Package Index (PyPI) is a repository of software for the Python programming language.You can use React on any project you want. It is a popular library for building user interfaces.',
    },

    {
      id: '4hfjkdj666',
      label: '2-Can I use React on a project?',
      content:
        'The Python Package Index (PyPI) is a repository of software for the Python programming language.The Python Package Index (PyPI) is a repository of software for the Python programming language.lorem30 You can use React on any project you want. It is a popular library for building user interfacesYou can use React on any project you want. It is a popular library for building user interfaces.You can use React on any project you want. It is a popular library for building user interfaces',
    },

    {
      id: '4hfjkdj777',
      label: '3-Can I use React on a project?',
      content:
        'The Python Package Index (PyPI) is a repository of software for the Python programming language.The Python Package Index (PyPI) is a repository of software for the Python programming language. You can use React on any project you want. It is a popular library for building user interfacesYou can use React on any project you want. It is a popular library for building user interfaces.',
    },
  ];

  function myFunction(items, expandedIndex) {
    return items.map((item, index) => {
      if (index === expandedIndex) {
        return 'Expanded!';
      } else {
        return 'Collapsed';
      }
    });
  }

  // myFunction(propItems, 0);
  // myFunction(propItems, 2);

  return <Accordion items={items} />;
}

export default App;
