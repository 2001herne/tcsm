export const ValidButtonNames = ["D_UP", "D_DOWN", "D_LEFT", "D_RIGHT", "A", "B", "X", "Y", "L_SHLDR", "L_TRGR", "L_STICK", "R_SHLDR", "R_TRGR", "R_STICK"] as const
export type ButtonTuple = typeof ValidButtonNames

export type Button = ButtonTuple[number]

export type Chord =  Button[]
export type Sequence = {
    mapping: Chord,
    delayMs: number
}[]

export type ButtonMappingTable = {
  [K in Button]?: Sequence
}

