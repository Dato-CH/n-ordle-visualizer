const TYPE = 'image/png'

const toBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Empty image'))), TYPE),
  )

const toFile = (blob: Blob, name: string) => new File([blob], `${name}.png`, { type: TYPE })

export const canShareImages = () =>
  navigator.canShare?.({ files: [toFile(new Blob(), 'image')] }) ?? false

export const copyImage = async (canvas: HTMLCanvasElement) =>
  navigator.clipboard.write([new ClipboardItem({ [TYPE]: toBlob(canvas) })])

export const saveImage = async (canvas: HTMLCanvasElement, name: string) => {
  const url = URL.createObjectURL(await toBlob(canvas))
  const link = document.createElement('a')
  link.href = url
  link.download = `${name}.png`
  link.click()
  URL.revokeObjectURL(url)
}

export const shareImage = async (canvas: HTMLCanvasElement, name: string) =>
  navigator.share({ files: [toFile(await toBlob(canvas), name)] })
