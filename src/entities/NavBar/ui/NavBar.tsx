import './NavBar.scss'
import {Select} from "antd";
interface NavBarProps {
    handleSortChange: (value: string) => void;
}
const NavBar: React.FC<NavBarProps> = ({handleSortChange}) => {
  return (
    <> <nav>
      <div className="nav__content container">
        <div className="nav__content-title">
          <h3 style={{ fontSize: '36px', fontWeight: 600 }}>
            Меню
          </h3>
        </div>
        <div className="nav__content-sorting">
            <Select
                defaultValue="По названию ⬆"
                style={{ width: 200}}
                onChange={handleSortChange}
                options={[
                    { value: 'titledesc', label: 'По названию ⬇' },
                    { value: 'titleasc', label: 'По названию ⬆' },
                    { value: 'priceasc', label: 'По цене ⬇' },
                    { value: 'pricedesc', label: 'По цене ⬆',},
                ]}
            />

        </div>

      </div>
    </nav>
    </>
  );
}
export default NavBar