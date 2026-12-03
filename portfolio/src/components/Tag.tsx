// En liten "pille" med tekst – brukes for fag og ferdigheter.
type TagProps = {
  label: string
}

function Tag({ label }: TagProps) {
  return <li className="tag">{label}</li>
}

export default Tag