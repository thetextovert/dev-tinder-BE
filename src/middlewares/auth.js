export const authMiddleware = (req, res, next) => {
  const authToken = "xyz";
  const isAuthenticated = "xyz" === authToken;
  if (!isAuthenticated) {
    return res.status(401).send("Inauthenticated: No token provided");
  } else {
    next();
  }
};