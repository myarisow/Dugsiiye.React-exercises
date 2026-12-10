import propTypes from 'prop-types';

const UserCard = ({ name, email }) => {
    return (
        <div>
            <h2>{name}</h2>
            <p>{email}</p>
        </div>
    );
};

UserCard.propTypes = {
    name: propTypes.string.isRequired,
    email: propTypes.string.isRequired,
};

export default UserCard;

