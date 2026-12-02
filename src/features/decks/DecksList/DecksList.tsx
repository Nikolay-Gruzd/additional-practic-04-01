import s from './DecksList.module.css'
import { useEffect } from 'react'
import { decksApi } from '../decks-api'
import { useAppDispatch } from '../../../app/store'
import { setDecksAC } from '../decks-reducer'
import { DeckItem } from './DeckItem/DeckItem'
import { selectDecks } from '../decks-selectors'
import { useSelector } from 'react-redux'

export const DecksList = () => {
  const dispatch = useAppDispatch()
  const decks = useSelector(selectDecks)

  useEffect(() => {
    decksApi.fetchDecks().then((res) => {
      dispatch(setDecksAC(res.data.items))
    })
  }, [])

  return <ul className={s.list}>
    {
      decks.map((deck) => (<DeckItem key={deck.id} deck={deck} />))
    }
  </ul>
}
