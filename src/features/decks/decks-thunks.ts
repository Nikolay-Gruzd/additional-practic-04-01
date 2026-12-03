import { Dispatch } from 'redux'
import { decksApi } from './decks-api'
import { setDecksAC } from './decks-reducer'

export const fetchDecksTC = () => (dispatch: Dispatch) => {
  decksApi.fetchDecks().then((res) => {
    dispatch(setDecksAC(res.data.items))
  })
}