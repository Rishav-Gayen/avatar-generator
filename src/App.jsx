import {useState, useEffect} from 'react';
import { ToastContainer, toast } from 'react-toastify';



const App = () => {
  const [option, setOption] = useState('illus-male');
  const [src, setSrc] = useState(option);
  const [displayUrl, setDisplayUrl] = useState('');

  async function getData() {
      switch(option) {
        case 'illus-male': {
          const seed = Math.floor(Math.random() * 1000)
          const response = await fetch(`https://api.dicebear.com/7.x/avataaars/svg?seed=male-${seed}`);
          const res = await response.text();
          const svgBlob = new Blob([res], { type: 'image/svg+xml' });
          const svgUrl = URL.createObjectURL(svgBlob);
          setDisplayUrl(`https://api.dicebear.com/7.x/avataaars/svg?seed=male-${seed}`);
          setSrc(svgUrl);
          break;
        }

        case 'illus-female': {
          const seed = Math.floor(Math.random() * 1000);
          const response = await fetch(`https://api.dicebear.com/7.x/avataaars/svg?seed=female-${seed}`);
          const res = await response.text();
          const svgBlob = new Blob([res], { type: 'image/svg+xml' });
          const svgUrl = URL.createObjectURL(svgBlob);
          setSrc(svgUrl);
          setDisplayUrl(`https://api.dicebear.com/7.x/avataaars/svg?seed=female-${seed}`)
          break;
        }

        case 'real-male': {
          const response = await fetch('https://randomuser.me/api/?gender=male');
          const res = await response.json();
          const downloadLink = res.results[0].picture.large;
          setDisplayUrl(downloadLink);
          setSrc(downloadLink);
          break;
        }

        case 'real-female': {
          const response = await fetch('https://randomuser.me/api/?gender=female');
          const res = await response.json();
          const downloadLink = res.results[0].picture.large;
          setSrc(downloadLink);
          setDisplayUrl(downloadLink);
          break;
        }

        default:  {
          const seed = Math.random().toString(36).substring(2, 15); // Random string
          const response = await fetch(`https://api.dicebear.com/9.x/${option}/svg?seed=${seed}`);
          const result = await response.text();
          const svgBlob = new Blob([result], { type: 'image/svg+xml' });
          const svgUrl = URL.createObjectURL(svgBlob);
          setDisplayUrl(`https://api.dicebear.com/9.x/${option}/svg?seed=${seed}`)
          setSrc(svgUrl);
          break;
        }
      }
    
    }

  useEffect(() => {
    getData()

    return () => {
      if (src.startsWith('blob:')) {
        URL.revokeObjectURL(src);
      }
    }
  }, [option]);

  function handleClick() {
    getData();
  }

  async function handleCopy() {
      navigator.clipboard.writeText(displayUrl);
      toast.success('Image link copied')
  }

  async function handleDownload() {
    try {
      const a = document.createElement('a');
      a.href = src;
      a.download = 'avatar.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error('Download failed:', err);
    }
  }




  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="flex flex-col gap-8 items-center max-w-md w-full">
        {/* Avatar Container */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <img 
            src={src} 
            alt="Generated Avatar" 
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-white/20 shadow-2xl shadow-blue-500/30 object-cover"
          />
        </div>

        {/* Content */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Avatar Generator
          </h1>
          <p className="text-gray-300 text-lg max-w-md">
            Generate male, female, cartoon, or realistic avatars with a single click.
          </p>
        </div>

        {/* Controls */}
        <div className="w-full space-y-6">
          {/* Select Dropdown */}
          <div className="relative">
            <select 
              onChange={(e) => setOption(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
            >
              <option value="illus-male" className="bg-gray-800">Male (Illustration)</option>
              <option value="illus-female" className="bg-gray-800">Female (Illustration)</option>
              <option value="real-male" className="bg-gray-800">Male (Realistic)</option>
              <option value="real-female" className="bg-gray-800">Female (Realistic)</option>
              <option value="adventurer" className="bg-gray-800">Adventurer</option>
              <option value="croodles" className="bg-gray-800">Croodles</option>
              <option value="bottts" className="bg-gray-800">Bottts (Robotic)</option>
              <option value="pixel-art" className="bg-gray-800">Pixel Art</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <p className="
            w-full
            px-4 py-3
            rounded-xl
            bg-white/5
            border border-white/10
            text-sm text-gray-300
            break-all
            backdrop-blur-sm
            shadow-inner
          ">
            {displayUrl}
          </p>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={handleClick} className="cursor-pointer flex-1 px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-blue-500/30 active:scale-95">
              Change
            </button>
            <button onClick={handleDownload} className="cursor-pointer flex-1 px-6 py-3 bg-linear-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-purple-500/30 active:scale-95">
              Download
            </button>
            <button onClick={handleCopy} className="cursor-pointer flex-1 px-6 py-3 bg-linear-to-r from-gray-700 to-gray-800 text-white rounded-lg font-medium hover:from-gray-800 hover:to-gray-900 transition-all duration-300 shadow-lg hover:shadow-gray-500/30 active:scale-95 border border-gray-600">
              Copy
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-gray-500 text-sm text-center">
          Click on any option above to generate a new avatar instantly
        </p>
      </div>

      <ToastContainer position="top-center" autoClose={1200} hideProgressBar={false} newestOnTop closeOnClick/>
    </div>
  )
}

export default App
