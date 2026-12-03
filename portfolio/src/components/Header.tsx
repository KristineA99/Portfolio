type HeaderProps = {
  name: string
}

function Header({ name }: HeaderProps) {
  return (
    <header className="header">
      <h1>{name}</h1>
    </header>
  )
}

export default Header