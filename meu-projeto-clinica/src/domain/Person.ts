export abstract class Person {
  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public phone: string,
    public isActive: boolean = true
  ) {}

  // Metodos Abstratos (Polimorfismo obrigatorio nas subclasses)
  abstract getRole(): string;
  abstract getInfo(): string;
}
