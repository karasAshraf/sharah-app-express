import { roleEnum } from "../../DB/model/Users.model.js";

export const endpoint={
profile:[roleEnum.user,roleEnum.admin],
restoreAccount:[roleEnum.admin],
deleteACcount:[roleEnum.admin]

}