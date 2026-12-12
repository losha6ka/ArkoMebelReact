// import { AppDispatch, RootState } from "../store";
// import { doc, setDoc, getDoc } from "firebase/firestore";
// import { db } from "../../firebase/firebase";
// import { setUser } from "../reducers/authReducer";

// export const fetchUserFromFirestore = (uid: string) => async (dispatch: AppDispatch) => {
//     try {
//         const ref = doc(db, "users", uid);
//         const snap = await getDoc(ref);
//         if (snap.exists()) {
//             dispatch(setUser(snap.data().items || []));
//         }
//     } catch (error) {
//         console.error(`Ошибка при загрузке корзины: ${error}`)
//     }

// };

// export const saveUserToFirestore = (uid: string) => async (dispatch: AppDispatch, getState: () => RootState) => {
//     try {
//         const { cart } = getState();
//         await setDoc(doc(db, "carts", uid), {
//             items: cart.items
//         });
//     } catch (error) {
//         console.error(`Ошибка при сохранении корзины: ${error}`)
//     }

// };
