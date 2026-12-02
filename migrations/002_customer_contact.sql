-- Contact details are now required for every customer, and the old phone column is replaced.
ALTER TABLE customers ADD COLUMN contact_phone TEXT NOT NULL;
ALTER TABLE customers DROP COLUMN phone;
CREATE UNIQUE INDEX customers_email_idx ON customers (email);
