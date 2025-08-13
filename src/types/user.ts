import { User } from 'firebase/auth';

export type UserType = Pick<User, 'uid' | 'email' | 'displayName'> | null;
