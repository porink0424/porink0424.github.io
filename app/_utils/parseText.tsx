const reflectBrAndBold = (text: string) => {
  const ret = []

  let i = 0
  let tmpText = ''
  while (i < text.length) {
    if (text[i] === '\n') {
      if (tmpText.length > 0) ret.push(<span key={`reflectBrAndBold-${i - 1}`}>{tmpText}</span>)
      ret.push(<br key={`reflectBrAndBold-${i}`} />)
      tmpText = ''
      i += 1
    } else if (text[i] === '*' && text[i + 1] === '*') {
      if (tmpText.length > 0) ret.push(<span key={`reflectBrAndBold-${i - 1}`}>{tmpText}</span>)
      tmpText = ''
      i += 2
      while (text[i] !== '*' || text[i + 1] !== '*') {
        tmpText += text[i]
        i += 1
      }
      if (tmpText.length > 0)
        ret.push(
          <strong className='font-semibold text-fg' key={`reflectBrAndBold-${i - 1}`}>
            {tmpText}
          </strong>,
        )
      tmpText = ''
      i += 2
    } else {
      tmpText += text[i]
      i += 1
    }
  }
  if (tmpText.length > 0) ret.push(<span key={`reflectBrAndBold-${i}`}>{tmpText}</span>)

  return ret
}

export const parseText = (text: string) => {
  /**
   * textの中に、[text](link)という形式の文字列を見つけて、aタグとして返す
   * 改行はbrタグに変換する
   * **bold**は太文字に変換する
   * ↑実装の簡単のため、上記が入れ子になっているものは未対応
   */

  const regax = /\[(.*?)\]\((.*?)\)/g
  const matches = text.matchAll(regax)

  const ret = []
  let index = 0
  Array.from(matches).forEach((match) => {
    if (match.index === undefined) return
    ret.push(
      <span key={`parseText-1-${index}`}>{reflectBrAndBold(text.slice(index, match.index))}</span>,
    )
    index = match.index + match[0].length
    ret.push(
      <a
        key={`parseText-2-${match.index}`}
        className='text-accent underline underline-offset-4 decoration-accent/30 hover:decoration-accent transition-colors'
        href={match[2]}
        target='_blank'
        rel='noopener noreferrer'
      >
        {match[1]}
      </a>,
    )
  })
  if (text.slice(index).length > 0)
    ret.push(<span key={`parseText-3-${index}`}>{reflectBrAndBold(text.slice(index))}</span>)
  return ret
}
