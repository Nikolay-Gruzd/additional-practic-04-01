import { Deck } from './decks-api.types'

const initialState = {
  decks: [] as Deck[],
  searchParams: {
    name: '',
  },
}

type DecksState = typeof initialState

export const decksReducer = (state: DecksState = initialState, action: DecksActions): DecksState => {
  switch (action.type) {
    case 'DECKS/SET-DECKS':
      return { ...state, decks: action.decks }
    default:
      return state
  }
}

type DecksActions = ReturnType<typeof setDecksAC>

export const setDecksAC = (decks: Deck[]) => ({
  type: 'DECKS/SET-DECKS' as const,
  decks,
})

// 1. Написать action creator (setDecksAC)
// 2. Написать case в reducer для этого action
// 3. Задиспатчить action в компоненте DecksList
// 4. Получить decks из redux state в компоненте DecksList
// 5. Отрендерить decks, используя компонент DecksList