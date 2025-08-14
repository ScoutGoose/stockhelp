function formatDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const formattedDate = `${yyyy}-${mm}-${dd}`;
  return formattedDate;
}

function getDateNDaysAgo(n) {
  const today = new Date();
  today.setDate(today.getDate() - n);
  return formatDate(today);
}

export const dates = {
  startDate: getDateNDaysAgo(3),
  endDate: getDateNDaysAgo(1),
};
