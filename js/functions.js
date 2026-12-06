const checkLength = (string, maxLength) => string.length <= maxLength;

checkLength('проверяемая строка', 20); // true
checkLength('проверяемая строка', 18); // true
checkLength('проверяемая строка', 10); // false

const isPalindrome = (string) => {
  const normalized = string.toLowerCase().replaceAll(' ', '');
  const reversed = [...normalized].reverse().join('');
  return normalized === reversed;
};

isPalindrome('топот');  // true
isPalindrome('ДовОд');   // true
isPalindrome('Кекс');    // false


const parseTime = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const isMeetingInWorkday = (workStart, workEnd, meetingStart, duration) => {
  const workStartMinutes = parseTime(workStart);
  const workEndMinutes = parseTime(workEnd);
  const meetingStartMinutes = parseTime(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + duration;

  return meetingStartMinutes >= workStartMinutes && meetingEndMinutes <= workEndMinutes;
};

isMeetingInWorkday('08:00', '17:30', '14:00', 90); // true
isMeetingInWorkday('8:0', '10:0', '8:0', 120);     // true
isMeetingInWorkday('08:00', '14:30', '14:00', 90); // false
isMeetingInWorkday('14:00', '17:30', '08:0', 90);  // false
isMeetingInWorkday('8:00', '17:30', '08:00', 900); // false
