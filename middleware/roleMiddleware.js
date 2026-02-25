exports.checkRole = (role) => {
  return (req, res, next) => {
    const userRole = req.headers.role;

    if (!userRole || userRole !== role) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next();
  };
};