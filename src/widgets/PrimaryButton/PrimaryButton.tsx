
import './PrimaryButton.scss';
interface PrimaryButtonProps {
    onClick?: () => void;
    text: string;
}
const PrimaryButton: React.FC<PrimaryButtonProps> = ({ onClick, text }) => {
    return (
        <button className='primary-button' onClick={onClick}>
            <span>{text}</span>
        </button>
    );
}
export default PrimaryButton;