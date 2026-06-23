const bcrypt = require('bcryptjs');

const password = 'admin123'; // your desired admin password

bcrypt.genSalt(10, (err, salt) => {
  bcrypt.hash(password, salt, (err, hash) => {
    if (err) throw err;
    console.log('✅ Hashed password:');
    console.log(hash);
  });
});
