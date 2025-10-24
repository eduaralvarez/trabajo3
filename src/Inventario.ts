class Articulo {
  constructor(
    public codigo: number,
    public titulo: string,
    public costo: number,
    public cantidad: number
  ) {}
}

class Almacen {
  private articulos: Articulo[] = [];

  incluirArticulo(articulo: Articulo): void {
    this.articulos.push(articulo);
  }

  buscarPorTitulo(titulo: string): Articulo | undefined {
    return this.articulos.find(
      (a) => a.titulo.toLowerCase() === titulo.toLowerCase()
    );
  }

  mostrarArticulos(): void {
    if (this.articulos.length === 0) {
      console.log("El almacén no tiene artículos registrados.");
      return;
    }
    console.log("Catálogo de artículos disponibles:");
    this.articulos.forEach((a) => {
      console.log(
        `Código: ${a.codigo} | Título: ${a.titulo} | Costo: $${a.costo} | Cantidad: ${a.cantidad}`
      );
    });
  }

  valorInventario(): number {
    return this.articulos.reduce(
      (acum, a) => acum + a.costo * a.cantidad,
      0
    );
  }
}

const almacen = new Almacen();
almacen.incluirArticulo(new Articulo(1, "Camisas", 25, 30));
almacen.incluirArticulo(new Articulo(2, "Pantalones", 40, 20));
almacen.incluirArticulo(new Articulo(3, "Zapatos", 60, 15));

almacen.mostrarArticulos();

const encontrado = almacen.buscarPorTitulo("pantalones");
console.log("Artículo encontrado:", encontrado);
console.log("Valor total del almacén: $", almacen.valorInventario());
