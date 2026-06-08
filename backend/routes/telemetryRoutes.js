import express from 'express';
import { activeCartSessions } from '../metrics.js';

const router = express.Router();

router.post('/cart-state', (req, res) => {
  const { active } = req.body;
  const cartState = active ? 1 : 0;

  activeCartSessions.set(cartState);

  res.json({
    ok: true,
    activeCartSessions: cartState,
  });
});

export default router;
