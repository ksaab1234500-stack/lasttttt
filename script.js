const stripe = require('stripe')('your_secret_key_here');

// This function is called when the user clicks "Pay"
async function createPayment() {
    const paymentIntent = await stripe.paymentIntents.create({
        amount: 99900, // Price in cents
        currency: 'usd',
        payment_method: 'pm_card_visa', // The user's card
        confirm: true,
        
        // THIS IS THE KEY PART TO REMOVE OTP
        payment_method_options: {
            card: {
                request_three_d_secure: 'never', 
            },
        },
        // Automatic payment bypasses extra steps if the bank allows it
        off_session: true, 
    });
    console.log("Payment Success without OTP!");
}