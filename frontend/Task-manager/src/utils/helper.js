export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);

};  

export const addThousandsSeparator = (num) => {
    if (num == null || isNaN(num)) return "";

    const [integerPart, fractionalPart] = num.toString().split(".");
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    
    return fractionalPart ? `${formattedInteger}.${fractionalPart}` : formattedInteger;
};


// Backend zwraca rolę "member" dla zwykłego użytkownika – traktujemy ją jak "user".
export const normalizeRole = (role) => (role === "admin" ? "admin" : "user");

export const getHomePath = (user) =>
    normalizeRole(user?.role) === "admin" ? "/admin/dashboard" : "/user/dashboard";
