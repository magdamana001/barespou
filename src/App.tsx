import { useState, useRef, useEffect } from 'react'
import { Download, Utensils, Calendar } from 'lucide-react'

function App() {
  const [day, setDay] = useState('VIERNES')
  const [first1, setFirst1] = useState('Paella mixta')
  const [first2, setFirst2] = useState('Ensalada de filetes de caballa')
  const [second1, setSecond1] = useState('Tumbet de lomo')
  const [second2, setSecond2] = useState('Filete de dorada a la andaluza')

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [templateLoaded, setTemplateLoaded] = useState(false)
  const templateImg = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const img = new Image()
    img.src = '/menu-template.png'
    img.onload = () => {
      templateImg.current = img
      setTemplateLoaded(true)
      // Wait for fonts to be ready
      document.fonts.ready.then(() => {
        drawMenu()
      })
    }
  }, [])

  useEffect(() => {
    if (templateLoaded) {
      document.fonts.ready.then(() => {
        drawMenu()
      })
    }
  }, [day, first1, first2, second1, second2, templateLoaded])

  const drawMenu = () => {
    const canvas = canvasRef.current
    if (!canvas || !templateImg.current) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size to match image
    canvas.width = templateImg.current.width
    canvas.height = templateImg.current.height

    // Draw template
    ctx.drawImage(templateImg.current, 0, 0)

    // Text settings
    ctx.textAlign = 'center'
    ctx.fillStyle = '#1a1a1a' // Dark color from the template

    // Draw Day of the week
    ctx.font = '700 56px "Cinzel", serif'
    ctx.fillText(day.toUpperCase(), canvas.width / 2, 330)

    // Draw First Dishes
    ctx.font = 'italic 400 64px "Italianno", cursive'
    // Adjusting positions based on the template
    ctx.fillText(first1, canvas.width / 2, 430)
    ctx.fillText(first2, canvas.width / 2, 490)

    // Draw Separator Line
    ctx.beginPath()
    ctx.moveTo(canvas.width / 2 - 120, 535)
    ctx.lineTo(canvas.width / 2 + 120, 535)
    ctx.lineWidth = 2
    ctx.strokeStyle = '#1a1a1a'
    ctx.stroke()

    // Draw Second Dishes
    ctx.fillText(second1, canvas.width / 2, 600)
    ctx.fillText(second2, canvas.width / 2, 660)
  }

  const downloadImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `menu-${day.toLowerCase()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="min-h-screen bg-stone-100 py-12 px-4 sm:px-6 lg:px-8 font-sans text-stone-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* Left Column: Form */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-stone-200">
          <h1 className="text-3xl font-bold mb-8 flex items-center gap-3 text-stone-800">
            <Utensils className="w-8 h-8 text-amber-600" />
            Generador de Menú
          </h1>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-stone-600 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Día de la Semana
              </label>
              <input
                type="text"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none bg-stone-50"
                placeholder="Ej: VIERNES"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-stone-700 border-b pb-2">Primeros Platos</h2>
              <input
                type="text"
                value={first1}
                onChange={(e) => setFirst1(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none bg-stone-50"
                placeholder="Primer plato 1"
              />
              <input
                type="text"
                value={first2}
                onChange={(e) => setFirst2(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none bg-stone-50"
                placeholder="Primer plato 2"
              />
            </div>

            <div className="space-y-4 pt-4">
              <h2 className="text-lg font-semibold text-stone-700 border-b pb-2">Segundos Platos</h2>
              <input
                type="text"
                value={second1}
                onChange={(e) => setSecond1(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none bg-stone-50"
                placeholder="Segundo plato 1"
              />
              <input
                type="text"
                value={second2}
                onChange={(e) => setSecond2(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none bg-stone-50"
                placeholder="Segundo plato 2"
              />
            </div>

            <button
              onClick={downloadImage}
              className="w-full mt-8 bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 transform hover:-translate-y-1"
            >
              <Download className="w-6 h-6" />
              Descargar Menú (.png)
            </button>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="sticky top-12">
          <h2 className="text-xl font-semibold text-stone-600 mb-4 text-center">Vista Previa</h2>
          <div className="bg-white p-4 rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
            <canvas
              ref={canvasRef}
              className="w-full h-auto rounded-lg"
              style={{ maxWidth: '100%' }}
            />
          </div>
          <p className="mt-4 text-sm text-stone-500 text-center italic">
            La imagen se genera automáticamente al modificar los campos.
          </p>
        </div>

      </div>
    </div>
  )
}

export default App
