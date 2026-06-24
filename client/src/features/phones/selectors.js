export const selectPhones = (state) => state.phones.items;
export const selectLoading = (state) => state.phones.isLoading;
export const selectError = (state) => state.phones.error;
export const selectSelectedPhone = (state) => state.phones.selectedPhone;
export const selectPreorders = (state) => state.phones.preorders;
export const selectAllPreorders = (state) => state.phones.allPreorders;
