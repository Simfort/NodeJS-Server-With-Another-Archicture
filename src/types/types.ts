export interface User {
  id: string;
  password: string;
  email: string;
  username: string;
}
export interface Post {
  id: string;
  description: string;
  title: string;
  user_id: string;
}
