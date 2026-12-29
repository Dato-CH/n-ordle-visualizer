import { useEffect, useRef, useState } from 'react'
import { drawImage, type ImageContent } from '../image/drawImage'
import { canShareImages, copyImage, saveImage, shareImage } from '../image/exportImage'

type Props = { content: ImageContent; fileName: string }

export const ShareImage = ({ content, fileName }: Props) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    drawImage(canvas.current!, content)
    setStatus('')
  }, [content])

  const copy = () =>
    copyImage(canvas.current!).then(
      () => setStatus('Copied'),
      () => setStatus('Copying is blocked here. Use Save instead.'),
    )

  const share = () =>
    shareImage(canvas.current!, fileName).catch((error: Error) => {
      if (error.name !== 'AbortError') setStatus('Sharing failed. Use Save instead.')
    })

  return (
    <>
      <div className="actions">
        <span role="status">{status}</span>
        <button onClick={() => saveImage(canvas.current!, fileName)}>Save</button>
        {canShareImages() && <button onClick={share}>Share</button>}
        <button className="suggested" onClick={copy}>
          Copy
        </button>
      </div>
      <canvas ref={canvas} role="img" aria-label={`${content.title}, ${content.subtitle}`} />
    </>
  )
}
