import { useEffect, useState } from 'react'
import { drawImage, type ImageContent } from '../image/drawImage'
import { canShareImages, copyImage, saveImage, shareImage } from '../image/exportImage'

type Props = { content: ImageContent; fileName: string }

export const ShareImage = ({ content, fileName }: Props) => {
  const [canvas] = useState(() => document.createElement('canvas'))
  const [source, setSource] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    drawImage(canvas, content)
    setSource(canvas.toDataURL())
    setStatus('')
  }, [canvas, content])

  const copy = () =>
    copyImage(canvas).then(
      () => setStatus('Copied'),
      () => setStatus('Copying is blocked here. Use Save instead.'),
    )

  const share = () =>
    shareImage(canvas, fileName).catch((error: Error) => {
      if (error.name !== 'AbortError') setStatus('Sharing failed. Use Save instead.')
    })

  return (
    <>
      <div className="actions">
        <span role="status">{status}</span>
        <button onClick={() => saveImage(canvas, fileName)}>Save</button>
        {canShareImages() && <button onClick={share}>Share</button>}
        <button className="suggested" onClick={copy}>
          Copy
        </button>
      </div>
      {source && <img src={source} alt={`${content.title}, ${content.subtitle}`} />}
    </>
  )
}
