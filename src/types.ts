export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Arrow {
  id: string;
  x: number;
  y: number;
  direction: Direction;
}

export type Cell = 0 | Arrow;
export type Grid = Cell[][];

export interface Level {
  id: number;
  title: string;
  rows: number;
  cols: number;
  arrows: Arrow[];
}

export interface GameState {
  grid: Grid;
  arrows: Arrow[];
  moves: number;
  hintsUsed: number;
  solved: boolean;
}
