const state = { user: 'Admin', privileges: ['read', 'write'] };

const newState = {
  ...state,
  privileges: state.privileges.concat('delete')
};