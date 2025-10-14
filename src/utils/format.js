import { format, parseISO } from 'date-fns';

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy');
  } catch {
    return 'Invalid Date';
  }
};

export const formatDateTime = (dateString, timeString) => {
  if (!dateString) return 'N/A';
  try {
    const dateTime = parseISO(`${dateString}T${timeString || '00:00'}`);
    return format(dateTime, 'MMM dd, yyyy • h:mm a');
  } catch {
    return 'Invalid Date';
  }
};

export const formatTime = (timeString) => {
  if (!timeString) return 'N/A';
  try {
    const time = parseISO(`2000-01-01T${timeString}`);
    return format(time, 'h:mm a');
  } catch {
    return 'Invalid Time';
  }
};

export const formatCurrency = (amount) => {
  if (typeof amount !== 'number') return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getInitials = (name) => {
  if (!name) return 'U';
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formatNumber = (number) => {
  if (typeof number !== 'number') return '0';
  return new Intl.NumberFormat('en-US').format(number);
};

export const formatPercentage = (value, total) => {
  if (!total || total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${Math.round(percentage)}%`;
};

export const formatDuration = (minutes) => {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

export const formatAddress = (venue) => {
  if (!venue) return 'N/A';
  const { address, city, state, zipCode } = venue;
  return `${address}, ${city}, ${state} ${zipCode}`;
};

export const formatPhoneNumber = (phone) => {
  if (!phone) return 'N/A';
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Check if the number is valid
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  } else if (cleaned.length === 11 && cleaned[0] === '1') {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  
  // Return original if format doesn't match
  return phone;
};

export const formatSocialNumber = (number) => {
  if (typeof number !== 'number') return '0';
  
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + 'M';
  } else if (number >= 1000) {
    return (number / 1000).toFixed(1) + 'K';
  }
  
  return number.toString();
};

export const formatTimeAgo = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = parseISO(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return format(date, 'MMM dd, yyyy');
  } catch {
    return 'Invalid Date';
  }
};

export const formatFileType = (filename) => {
  if (!filename) return 'Unknown';
  const extension = filename.split('.').pop().toLowerCase();
  const types = {
    jpg: 'Image',
    jpeg: 'Image',
    png: 'Image',
    gif: 'Image',
    webp: 'Image',
    pdf: 'PDF',
    doc: 'Document',
    docx: 'Document',
    xls: 'Spreadsheet',
    xlsx: 'Spreadsheet',
    ppt: 'Presentation',
    pptx: 'Presentation',
    txt: 'Text',
    zip: 'Archive',
    rar: 'Archive'
  };
  return types[extension] || 'File';
};

export default {
  formatDate,
  formatDateTime,
  formatTime,
  formatCurrency,
  formatFileSize,
  truncateText,
  getInitials,
  capitalize,
  formatNumber,
  formatPercentage,
  formatDuration,
  formatAddress,
  formatPhoneNumber,
  formatSocialNumber,
  formatTimeAgo,
  formatFileType
};