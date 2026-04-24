const fakeDatabase = [
    { id: 1, email: "jacob@test.com", password: "password123", role: "admin" },
    { id: 2, email: "guest@test.com", password: "guestpass", role: "user" }
];

function mockLogin(emailAttempt, passwordAttempt) {
    const loginUserPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("checking if user exists in database...")
        }, 2000)
    })

    return loginUserPromise;
}

mockLogin()