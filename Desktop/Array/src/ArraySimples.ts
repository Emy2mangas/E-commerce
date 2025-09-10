export class ArraySimples<T> {
  private _valores: T[];

  constructor(valores: T[]) {
    this._valores = valores;
  }

  public get valores(): T[] {
    return this._valores;
  }

  public set valores(novosValores: T[]) {
    this._valores = novosValores;
  }

  public removeDuplicados(): T[] {
    return [...new Set(this._valores)];
  }
}
