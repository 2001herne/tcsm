import {Component, output} from '@angular/core';
import {from, map, pairwise, scan, toArray} from 'rxjs';

@Component({
  selector: 'app-onscreen-keyboard',
  imports: [],
  templateUrl: './onscreen-keyboard.html',
  styleUrl: './onscreen-keyboard.scss'
})
export class OnscreenKeyboard {
  private simpleKeymap: (string | string[])[][] = [
    [["1", "!"], ["2", "@"], ["3", "#"], ["4", "$"], ["5", "%"], ["6", "^"], ["7", "&"], ["8", "*"], ["9", "("], ["0", ")"]],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
        ["z", "x", "c", "v", "b", "n", "m"]
  ]

  protected keymap: Key[][];

  protected capsState = false

  charKey = output<string>()
  shiftKey = output<boolean>()
  backspaceKey = output<void>()
  confirm = output<void>()


  public processKeypress() {
    this.currentKey().callback(this.currentKey());
  }

  constructor() {
    this.keymap = this.simpleKeymap.map((row) => {
      return row.map((key) => {
        let keyMain, keyAlt
        if (typeof key === 'string') {
          keyMain = key
          keyAlt = key.toUpperCase();
        } else {
          keyMain = key[0]
          keyAlt = key[1]
        }
        return {
          key: keyMain,
          alt: keyAlt,
          width: 1,
          callback: (key: Key) => {this.charKey.emit(this.capsState ? key.alt : key.key)}
        }
      })
    })
    this.keymap[2] = [{
      key: "󰘶",
      alt: "󰌎",
      width: 1,
      callback: (key: Key) => {
        this.capsState = !this.capsState
        this.shiftKey.emit(this.capsState)
      }
    }, ...this.keymap[2]]
    this.keymap.push([{
      key: '󰭜',
      alt: '󰭜',
      width: 2,
      callback: (key: Key) => {
        this.backspaceKey.emit()
      }
    }, {
      key: '_'.repeat(10),
      alt: '_'.repeat(10),
      width: 5,
      callback: (arg0: Key) => {
        this.charKey.emit(" ")
      }
    }, {
      key: 'Confirm',
      alt: 'Confirm',
      width: 2,
      callback: () => {
        this.confirm.emit()
      }
    }])
  }

  protected selectedRow = 0;
  protected selectedColumn = 0;

  private rowWidth(row: number): number {
    return this.keymap[row]
      .map(key => key.width)
      .reduce((prev, current) => prev + current, 0);
  }

  // Converts a specific index in a row to a decimal position along the row.
  private indexToPosition(row: number, index: number): number {
     let columnsBefore = this.keymap[row]
      .map(key => key.width)
      .filter((k, idx) => idx < Math.floor(index))
      .reduce((prev, current) => prev + current, 0)
    let columnsInKey = (this.keymap[row][Math.floor(index)]?.width ?? 0) * (index % 1)

    return (columnsBefore + columnsInKey) / this.rowWidth(row)
  }

  // Converts a decimal position (from indexToPosition(...) to another row's positionspace
  private convertRowPosition(fromRow: number, toRow: number, position: number) {
    let toRowStartOffset = ((this.rowWidth(fromRow) - this.rowWidth(toRow)) / 2) / this.rowWidth(fromRow)
    console.log(toRowStartOffset)
    return (position - toRowStartOffset) * this.rowWidth(fromRow) / this.rowWidth(toRow);
  }

  // Converts a decimal position to a row index
  private positionToIndex(row: number, position: number): number {
    if (position < 0) return 0
    if (position >= 1) return this.keymap[row].length - 1
    let ranges2 = this.keymap[row]
      .map(k => {
        return {start: 0, width: k.width}
      })
      .map((() => {
        let acc = 0;
        return (k) => {
          let ret = {
            start: acc,
            width: k.width
          }
          acc += k.width
          return ret
        }
      })())
      .map((k) => {return{start: k.start, end: k.width + k.start}})
      .map((k, idx) => {return{...k, idx: idx}})
      .filter((k) => {
        return k.start <= position * this.rowWidth(row) && k.end > position * this.rowWidth(row)
      })
    return ranges2[0].idx
  }

  private indexToIndex(fromRow: number, toRow: number, index: number) {
    return this.positionToIndex(toRow,
      this.convertRowPosition(fromRow, toRow,
        this.indexToPosition(fromRow, index)
      )
    )
  }

  private select(row: number, column: number) {
    this.selectedRow = Math.min(Math.max(0, row), this.keymap.length - 1)
    this.selectedColumn = Math.min(Math.max(0, column), this.keymap[this.selectedRow].length - 1)
  }

  public right() {
    this.selectedColumn = Math.min(this.selectedColumn + 1, this.keymap[this.selectedRow].length - 1)
  }

  public left() {
    this.selectedColumn = Math.max(this.selectedColumn - 1, 0)
  }

  public down() {
    let targetRow = Math.min(this.selectedRow + 1, this.keymap.length - 1)
    this.selectedColumn = this.indexToIndex(
      this.selectedRow,
      targetRow,
      this.selectedColumn
    )
    this.selectedRow = targetRow
  }

  public up() {
    let targetRow = Math.max(this.selectedRow - 1, 0)
    this.selectedColumn = this.indexToIndex(
      this.selectedRow,
      targetRow,
      this.selectedColumn
    )
    this.selectedRow = targetRow
  }

  private currentKey() {
    return this.keymap[this.selectedRow][this.selectedColumn]
  }


}

interface Key {
  key: string,
  alt: string,
  width: number,
  callback: (arg0: Key) => void
}
