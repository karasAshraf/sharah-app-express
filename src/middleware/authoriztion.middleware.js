


export const authorization = (allowedRoles = []) => {
  return (req, res, next) => {
    // تحقق من وجود المستخدم
    if (!req.user) {
      return next(new Error("User not found in request"));
    }

    // تحقق من الدور
    if (!allowedRoles.includes(req.user.role)) {
      return next(new Error("user not authorizaed"));
    }

    // لو كله تمام، كمل
    next();
  };
};