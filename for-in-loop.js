// For In Loop

const user = {
    username: 'Immanuel',
    email: 'imm@meail.com'
}

for(let key in user){
    console.log(key);
    console.log(user[key]) // user[username] ---> user[email]
}