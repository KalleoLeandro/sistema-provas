import Quill from 'quill';
import Embed from 'quill/blots/embed';

type FractionValue = { numerator: string; denominator: string };

class Fraction extends Embed {
  static override blotName = 'fraction';
  static override tagName = 'span';
  static override className = 'math-fraction';

  static override create(value: FractionValue): HTMLElement {
    const node = super.create(value) as HTMLElement;
    const numerator = document.createElement('span');
    numerator.className = 'math-fraction-numerator';
    numerator.textContent = value.numerator;
    const denominator = document.createElement('span');
    denominator.className = 'math-fraction-denominator';
    denominator.textContent = value.denominator;
    node.setAttribute('role', 'math');
    node.setAttribute('aria-label', `${value.numerator} sobre ${value.denominator}`);
    node.append(numerator, denominator);
    return node;
  }

  static override value(node: HTMLElement): FractionValue | null {
    const numerator = node.querySelector('.math-fraction-numerator')?.textContent?.trim();
    const denominator = node.querySelector('.math-fraction-denominator')?.textContent?.trim();
    return numerator && denominator ? { numerator, denominator } : null;
  }

  html(): string {
    const value = Fraction.value(this.domNode as HTMLElement);
    return value ? Fraction.create(value).outerHTML : '';
  }
}

Quill.register(Fraction);
