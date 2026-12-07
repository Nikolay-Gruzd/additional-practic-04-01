import { Dispatch } from 'redux'
import { decksApi } from './decks-api'
import { addDecksAC, setDecksAC } from './decks-reducer'
import { AddDeckParams } from './decks-api.types'

export const fetchDecksTC = () => (dispatch: Dispatch) => {
  decksApi.fetchDecks().then((res) => {
    dispatch(setDecksAC(res.data.items))
  })
}

export const addDecksTC = (params: AddDeckParams) => (dispatch: Dispatch) => {
  return decksApi.addDeck(params).then((res) => {
    dispatch(addDecksAC(res.data))
  })
}