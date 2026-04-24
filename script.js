const fakeDatabase = [
    { id: 1, email: "jacob@test.com", password: "password123", role: "admin" },
    { id: 2, email: "guest@test.com", password: "guestpass", role: "user" }
];

function mockLogin(emailAttempt, passwordAttempt) {
    const userPromise = new Promise((resolve, reject) => {
        console.log("Do this")
    })
}

mockLogin()