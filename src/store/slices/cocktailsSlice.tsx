import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const url = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='

export type Cocktail = {
  id: string
  name: string
  image: string
  info: string
  glass: string
}

type CocktailsState = {
  loading: boolean
  searchTerm: string
  cocktails: Cocktail[]
}

const initialState: CocktailsState = {
  loading: false,
  searchTerm: 'a',
  cocktails: [],
}


export const fetchCocktails = createAsyncThunk(
  'cocktails/fetchCocktails',
  async (searchTerm: string) => {
    const res = await fetch(`${url}${searchTerm}`)
    const data = await res.json()

    if (!data.drinks) return []

    return data.drinks.map((item: any) => ({
      id: item.idDrink,
      name: item.strDrink,
      image: item.strDrinkThumb,
      info: item.strAlcoholic,
      glass: item.strGlass,
    }))
  }
)

const cocktailsSlice = createSlice({
  name: 'cocktails',
  initialState,
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCocktails.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchCocktails.fulfilled, (state, action) => {
        state.loading = false
        state.cocktails = action.payload
      })
      .addCase(fetchCocktails.rejected, (state) => {
        state.loading = false
        state.cocktails = []
      })
  },
})

export const { setSearchTerm } = cocktailsSlice.actions
export default cocktailsSlice.reducer