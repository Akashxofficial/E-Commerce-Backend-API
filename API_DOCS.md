API Documentation (endpoints summary)

Auth

POST /api/auth/register — body: { name, email, password }

POST /api/auth/login — body: { email, password } => returns { accessToken, refreshToken }

POST /api/auth/refresh-token — body: { refreshToken } => returns new tokens

POST /api/auth/logout — body: { refreshToken }

POST /api/auth/forgot-password — body: { email } => simulated email

POST /api/auth/reset-password — body: { token, password }



Products

POST /api/products — Create product (admin). Body: { name, description, price, category, stock, images }

GET /api/products — Query params: page, limit, category, minPrice, maxPrice, sort (price_asc|price_desc|date_asc), q (search)

GET /api/products/:id — Get single product

PUT /api/products/:id — Update product (admin)

DELETE /api/products/:id — Delete product (admin)

POST /api/products/:id/reviews — Add review (auth required). Body: { rating, comment }



Security & Performance notes


Input validation performed via express-validator.

Rate limiting applied globally via express-rate-limit.

CORS currently allowed for all origins — restrict for production.

Helmet and xss-clean used to harden common vulnerabilities.

For production, store refresh tokens in a secure store and rotate secrets.

Paginate queries to avoid returning large sets; add indexes for commonly filtered fields.
