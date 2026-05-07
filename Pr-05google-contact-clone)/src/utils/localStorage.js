const KEY = "contacts";

export const getContacts = () =>
  JSON.parse(localStorage.getItem(KEY)) || [];

export const setContactsLS = (data) =>
  localStorage.setItem(KEY, JSON.stringify(data));
