import { Link } from 'react-router-dom';
import './FormFooter.scss';

interface FormFooterProps {
    text?: string;
    linkName: string;
    to: string;
}

const FormFooter: React.FC<FormFooterProps> = ({ text, linkName, to }) => {
    return (
        <div className='form-footer'>
            <p>{text}</p>
            <Link to={to}>{linkName}</Link>
        </div>
    );
}

export default FormFooter;