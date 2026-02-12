export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('es-VE', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };
  
  export const formatDate = (date, options = {}) => {
    const defaultOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      ...options,
    };
    return new Intl.DateTimeFormat('es-VE', defaultOptions).format(new Date(date));
  };
  
  export const formatTime = (date) => {
    return new Intl.DateTimeFormat('es-VE', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };
  
  export const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  };