
// ****************** Server Types ******************
export type registerBodyType = {
  username: string;
  email: string;
  password: string;
};
export type loginBodyType = {
  email: string;
  password: string;
};

export type jwtPayloadType = {
  id: number;
  email: string;
  username: string;
  isAdmin: boolean;
};

// ****************** Client Types ******************

export type addWishType = {
  user_name: string;
  email: string;
  password: string;
  confirm_password: string;
};
