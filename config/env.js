import { config } from 'dotenv';

config({ quiet: true });

export const { SPIRAL_SESSION_SECRET } = process.env;
