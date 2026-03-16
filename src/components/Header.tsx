interface HeaderProps {
  totalCount: number;
  doneCount: number;
}

const Header = ({ totalCount, doneCount }: HeaderProps) => {
  return (
    <header>
      <h1>Study Task List</h1>
      <div className="stats">
        {totalCount} tasks • {doneCount} done
      </div>
    </header>
  );
};

export default Header;
