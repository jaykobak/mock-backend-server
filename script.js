const fakeDatabase = [
    { id: 1, email: "jacob@test.com", password: "password123", role: "admin" },
    { id: 2, email: "guest@test.com", password: "guestpass", role: "user" }
];

function mockLogin(emailAttempt, passwordAttempt) {
    const loginUserPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("checking if user exists in database...")

            const userFound = fakeDatabase.find(user => emailAttempt == user.email && passwordAttempt == user.password)
            if (userFound) {
                resolve(userFound)
            }

            else {
                reject("Error: Invalid email or password")
            }
        }, 2000)
    })

    return loginUserPromise;
}

mockLogin("jacob@test.com", "password123")
    .then((userObj) => {
        return userObj.role
    })
    .then((userRole) => {
        console.log(`Welcome to the dashboard. Your access level is ${userRole}`)
    })
    .catch((error) => {
        console.log(error)
    })
    .finally(() => {
        console.log("Authentication process complete.")
    })