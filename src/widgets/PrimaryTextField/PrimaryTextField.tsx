import './PrimaryTextField.scss';
interface PrimaryTextFieldProps {
    labelText?: string;
    placeholder?: string;
    value?: string;
}
const PrimaryTextField: React.FC<PrimaryTextFieldProps> = ({
    labelText,
    placeholder,
    value
}) => {
    return (
        <label htmlFor="" className='primary-label'>
            <span>{labelText}</span>
            <input type="text" placeholder={placeholder} value={value} />
        </label>
    )
}
export default PrimaryTextField;