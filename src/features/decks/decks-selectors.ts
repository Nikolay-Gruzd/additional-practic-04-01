import { AppRootState } from '../../app/store'


export const selectDecks = (decks: AppRootState) => decks.decksReducer.decks