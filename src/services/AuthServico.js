import {signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut,} from "firebase/auth";
import { auth } from "./firebaseConfig";

export const AuthServico = {
  login: async (email, senha) => {
    try {
      const credencial = await signInWithEmailAndPassword(auth, email, senha);
      return credencial.user;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  cadastrar: async (email, senha) => {
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      return credencial.user;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error(error.message);
    }
  },
};