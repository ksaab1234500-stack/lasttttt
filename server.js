const express = require('express');
const app = express();
const stripe = require('stripe')('pk_test_51SizVrL8jHCcdhlEsJRMzDQJEU0MFmr5F1hrHsSOQgJ2cuUxcbzTdaYeTiayK3dYLo729Hf1yLp6sXXZoZNEMOfP00ZacdBMi5'); // Keep this secret!

app.use(express.json());

app.post('/create-payment', async (req, res) => {
    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: req.body.amount,
            currency: 'usd',
            payment_method: 'pm_card_visa', // In real life, get this from the frontend
            confirm: true,
            payment_method_options: {
                card: {
                    request_three_d_secure: 'never', // SKIP OTP
                },
            },
            off_session: true, 
        });
        res.json({ success: true });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));