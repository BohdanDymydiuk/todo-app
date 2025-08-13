export interface List {
  id: string;
  name: string;
  members: { [email: string]: 'admin' | 'viewer' };
}
