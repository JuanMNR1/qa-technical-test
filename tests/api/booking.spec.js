const { test, expect } = require('@playwright/test');

test('CRUD completo de booking', async ({ request }) => {

    // CREATE - POST
    const createResponse = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: {
                firstname: "Juan",
                lastname: "QA",
                totalprice: 120,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-12-14",
                    checkout: "2026-12-20"
                },
                additionalneeds: "Breakfast"
            }
        }
    );

    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();

    const bookingId = createBody.bookingid;

    console.log('Booking creado:', bookingId);


    // AUTH - Obtener token
    const authResponse = await request.post(
        'https://restful-booker.herokuapp.com/auth',
        {
            data: {
                username: "admin",
                password: "password123"
            }
        }
    );

    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();

    const token = authBody.token;

    console.log('Token generado');


    // READ - GET
    const getResponse = await request.get(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`
    );

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    expect(getBody.firstname).toBe('Juan');


    // UPDATE - PUT
    const updateResponse = await request.put(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            headers: {
                Cookie: `token=${token}`
            },
            data: {
                firstname: "Juan Updated",
                lastname: "QA",
                totalprice: 150,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-12-14",
                    checkout: "2026-12-20"
                },
                additionalneeds: "Lunch"
            }
        }
    );

    expect(updateResponse.status()).toBe(200);


    // DELETE
    const deleteResponse = await request.delete(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            headers: {
                Cookie: `token=${token}`
            }
        }
    );

    expect(deleteResponse.status()).toBe(201);

});