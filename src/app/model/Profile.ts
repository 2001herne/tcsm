import {Button, ButtonMappingTable, Chord, Sequence} from './Button';
import {SequenceError} from 'rxjs';

export interface ProfileData {
  id: string,
  name: string,
  buttons: ButtonMappingTable
}

export class Profile implements ProfileData{
  id: string
  name: string
  buttons: ButtonMappingTable

  constructor(id: string, name: string, buttons: ButtonMappingTable) {
    this.id = id;
    this.name = name;
    this.buttons = buttons;
  }

  getMapping(button: Button) {
    return this.buttons[button]
  }
}
