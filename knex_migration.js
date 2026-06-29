/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  // 1. Users
  await knex.schema.createTable('users', (table) => {
    table.increments('user_id').primary();
    table.string('first_name', 100);
    table.string('last_name', 100);
    table.string('email', 255).notNullable().unique();
    table.string('password_hash', 255);
    table.enum('role', ['customer', 'supplier', 'vendor', 'admin']).defaultTo('customer');
    table.string('status', 50).defaultTo('pending');
    table.string('two_fa_code', 20);
    table.datetime('two_fa_expires_at');
    table.string('reset_code', 20);
    table.datetime('reset_expires');
    table.string('profile_picture', 255);
    table.timestamp('deletion_requested_at').nullable().defaultTo(null);
    table.string('deletion_reason', 255).nullable().defaultTo(null);
    table.timestamps(true, true); // creates created_at and updated_at
  });

  // 2. Admins
  await knex.schema.createTable('admins', (table) => {
    table.increments('admin_id').primary();
    table.string('email', 255).notNullable().unique();
    table.string('password', 255).notNullable();
    table.string('name', 255);
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

  // 3. Customers
  await knex.schema.createTable('customers', (table) => {
    table.increments('customer_id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('phone_number', 50);
    table.text('address');
    table.string('city', 100);
    table.string('country', 100);
    table.string('postal_code', 50);
    table.string('payment_card_last4', 4);
    table.string('payment_card_expiry', 10);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('user_id').references('users.user_id').onDelete('CASCADE');
  });

  // 4. Suppliers
  await knex.schema.createTable('suppliers', (table) => {
    table.increments('supplier_id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.boolean('approved').defaultTo(false);
    table.string('business_registration_number', 255);
    table.string('phone', 100);
    table.text('address');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('user_id').references('users.user_id').onDelete('CASCADE');
  });

  // 5. Vendors
  await knex.schema.createTable('vendors', (table) => {
    table.increments('vendor_id').primary();
    table.integer('user_id').unsigned().nullable();
    table.string('name', 255);
    table.string('email', 255);
    table.string('password', 255);
    table.string('company_name', 255);
    table.string('phone_number', 50);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('user_id').references('users.user_id').onDelete('SET NULL');
  });

  // 6. Orders
  await knex.schema.createTable('orders', (table) => {
    table.increments('order_id').primary();
    table.integer('customer_id').unsigned().notNullable();
    table.integer('vendor_id').unsigned().nullable();
    table.decimal('subtotal', 10, 2).defaultTo(0);
    table.decimal('shipping_fee', 10, 2).defaultTo(0);
    table.decimal('tax', 10, 2).defaultTo(0);
    table.decimal('total', 10, 2).defaultTo(0);
    table.string('shipping_method', 100);
    table.string('status', 50).defaultTo('Processing');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('customer_id').references('customers.customer_id').onDelete('CASCADE');
    table.foreign('vendor_id').references('vendors.vendor_id').onDelete('SET NULL');
  });

  // 7. Order Items
  await knex.schema.createTable('order_items', (table) => {
    table.increments('item_id').primary();
    table.integer('order_id').unsigned().notNullable();
    table.integer('vendor_id').unsigned().nullable();
    table.string('design_id', 50);
    table.string('title', 255);
    table.string('color', 50);
    table.string('material', 100);
    table.decimal('price', 10, 2).defaultTo(0);
    table.integer('quantity').defaultTo(1);
    table.text('img_src', 'longtext');
    table.string('size', 50);

    table.foreign('order_id').references('orders.order_id').onDelete('CASCADE');
    table.foreign('vendor_id').references('vendors.vendor_id').onDelete('SET NULL');
  });

  // 8. Design Requests
  await knex.schema.createTable('design_requests', (table) => {
    table.increments('design_id').primary();
    table.integer('vendor_id').unsigned().nullable();
    table.text('views', 'longtext');
    table.text('snapshots', 'longtext');
    table.text('preview', 'longtext');
    table.string('title', 255);
    table.text('description');
    table.string('status', 50).defaultTo('pending');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('vendor_id').references('vendors.vendor_id').onDelete('SET NULL');
  });

  // 9. Messages
  await knex.schema.createTable('messages', (table) => {
    table.increments('message_id').primary();
    table.integer('sender_id').unsigned().notNullable();
    table.integer('receiver_id').unsigned().notNullable();
    table.text('content').notNullable();
    table.boolean('is_read').defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('sender_id').references('users.user_id').onDelete('CASCADE');
    table.foreign('receiver_id').references('users.user_id').onDelete('CASCADE');
  });

  // 10. Customized Designs
  await knex.schema.createTable('customized_designs', (table) => {
    table.string('id', 50).notNullable().primary();
    table.integer('user_id').unsigned().nullable();
    table.integer('vendor_id').unsigned().nullable();
    table.string('name', 255);
    table.string('color', 50);
    table.string('material', 100);
    table.string('size', 50);
    table.text('views', 'longtext');
    table.text('snapshots', 'longtext');
    table.text('preview', 'longtext');
    table.string('status', 50).defaultTo('Pending');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

  // 11. Custom Uploads
  await knex.schema.createTable('custom_uploads', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().nullable();
    table.string('name', 255);
    table.text('src', 'longtext');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });

  // 12. Material Requests
  await knex.schema.createTable('material_requests', (table) => {
    table.increments('id').primary();
    table.integer('vendor_id').unsigned().nullable();
    table.integer('supplier_id').unsigned().nullable();
    table.string('material_name', 255);
    table.string('type', 255);
    table.integer('quantity');
    table.string('size', 255);
    table.enum('urgency', ['low', 'medium', 'high', 'Low', 'Medium', 'High']);
    table.enum('status', ['pending', 'quoted', 'renegotiating', 'accepted', 'rejected', 'completed']).defaultTo('pending');
    table.decimal('renegotiated_price', 10, 2).nullable().defaultTo(null);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('vendor_id').references('vendors.vendor_id').onDelete('SET NULL');
    table.foreign('supplier_id').references('suppliers.supplier_id').onDelete('SET NULL');
  });

  // 13. Bills
  await knex.schema.createTable('bills', (table) => {
    table.increments('id').primary();
    table.integer('request_id').unsigned().nullable();
    table.decimal('item_price', 10, 2).defaultTo(0);
    table.decimal('tax', 10, 2).defaultTo(0);
    table.decimal('shipping', 10, 2).defaultTo(0);
    table.decimal('total', 10, 2).defaultTo(0);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('request_id').references('material_requests.id').onDelete('CASCADE');
  });

  // 14. Vendor Products
  await knex.schema.createTable('vendor_products', (table) => {
    table.increments('id').primary();
    table.integer('vendor_id').unsigned().nullable();
    table.string('name', 255).notNullable();
    table.decimal('price', 10, 2).defaultTo(0);
    table.integer('stock').defaultTo(0);
    table.string('category', 255);
    table.string('image', 255);
    table.string('status', 50).defaultTo('Active');
    table.decimal('average_rating', 3, 2).defaultTo(0.00);
    table.integer('total_reviews').defaultTo(0);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('vendor_id').references('vendors.vendor_id').onDelete('SET NULL');
  });

  // 15. Supplier Inventory
  await knex.schema.createTable('supplier_inventory', (table) => {
    table.increments('id').primary();
    table.integer('supplier_id').unsigned().notNullable();
    table.string('name', 255).notNullable();
    table.string('type', 100);
    table.string('size', 255);
    table.decimal('price', 10, 2).defaultTo(0);
    table.integer('stock').defaultTo(0);
    table.enum('status', ['Active', 'Inactive']).defaultTo('Active');
    table.text('image', 'longtext');
    table.timestamps(true, true); // created_at and updated_at

    table.foreign('supplier_id').references('suppliers.supplier_id').onDelete('CASCADE');
  });

  // 16. Notifications
  await knex.schema.createTable('notifications', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('role', 50);
    table.string('title', 255);
    table.text('message');
    table.string('type', 50);
    table.boolean('is_read').defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('user_id').references('users.user_id').onDelete('CASCADE');
  });

  // 17. Product Reviews
  await knex.schema.createTable('product_reviews', (table) => {
    table.increments('id').primary();
    table.integer('product_id').unsigned().notNullable();
    table.integer('customer_id').unsigned().notNullable();
    table.integer('rating').notNullable();
    table.text('review_text');
    table.text('vendor_reply').nullable().defaultTo(null);
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('product_id').references('vendor_products.id').onDelete('CASCADE');
    table.foreign('customer_id').references('customers.customer_id').onDelete('CASCADE');
  });

  // 18. Complaints
  await knex.schema.createTable('complaints', (table) => {
    table.increments('complaint_id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.enum('type', ['order', 'vendor', 'technical', 'other']).defaultTo('other');
    table.string('order_id', 50);
    table.string('subject', 255).notNullable();
    table.text('message').notNullable();
    table.enum('status', ['pending', 'reviewed', 'resolved']).defaultTo('pending');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.foreign('user_id').references('users.user_id').onDelete('CASCADE');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  // Drop tables in reverse order of creation to prevent foreign key constraint errors
  await knex.schema.dropTableIfExists('complaints');
  await knex.schema.dropTableIfExists('product_reviews');
  await knex.schema.dropTableIfExists('notifications');
  await knex.schema.dropTableIfExists('supplier_inventory');
  await knex.schema.dropTableIfExists('vendor_products');
  await knex.schema.dropTableIfExists('bills');
  await knex.schema.dropTableIfExists('material_requests');
  await knex.schema.dropTableIfExists('custom_uploads');
  await knex.schema.dropTableIfExists('customized_designs');
  await knex.schema.dropTableIfExists('messages');
  await knex.schema.dropTableIfExists('design_requests');
  await knex.schema.dropTableIfExists('order_items');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('vendors');
  await knex.schema.dropTableIfExists('suppliers');
  await knex.schema.dropTableIfExists('customers');
  await knex.schema.dropTableIfExists('admins');
  await knex.schema.dropTableIfExists('users');
};
