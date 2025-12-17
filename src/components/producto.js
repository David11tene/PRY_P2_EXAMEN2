import { LitElement, html, css } from 'lit';

export class ProductoCard extends LitElement {

  static properties = {
    nombre: { type: String },
    precio: { type: Number },
    cantidad: { type: Number },
    total: { type: Number }
  };

  constructor() {
    super();
    this.nombre = 'Laptop';
    this.precio = 500;
    this.cantidad = 1;
    this.total = 0;
  }

  calcularTotal() {
    this.total = this.precio * this.cantidad;
  }

  aumentar() {
    this.cantidad++;
    this.calcularTotal();
  }

  disminuir() {
    if (this.cantidad > 1) {
      this.cantidad--;
      this.calcularTotal();
    }
  }

  actualizarNombre(e) {
    this.nombre = e.target.value;
  }

  actualizarPrecio(e) {
    this.precio = Number(e.target.value) || 0;
    this.calcularTotal();
  }

  render() {
    return html`
    <link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
      <div class="card bg-dark-subtle>
        <div class="row">
          <label>Nombre del producto:</label>
          <input type="text" value= "${this.nombre}"/>
        </div>

        <div class="row">
          Precio: <strong>${this.precio}</strong>
        </div>

        <div class="row">
          Cantidad: <strong>${this.cantidad}</strong>
        </div>

        <div class="row">
          <button @click=${this.aumentar}>+ Aumentar</button>
          <button @click=${this.disminuir}>- Disminuir</button>
        </div>

        <div class="total">
          Total: $${this.total}
        </div>
      </div>
    `;
  }
}

customElements.define('producto-card', ProductoCard);
