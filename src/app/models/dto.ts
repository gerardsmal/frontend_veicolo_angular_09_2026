export interface LoginReq {
  userName: string;
  password: string;
}
export interface LoginDTO{
  accessToken:string,
  tokenType:string
}
export interface MeDTO{
  id:number,
  userName:string,
	role:string,
	mailValidate:boolean,
  carelloSize:number
}
