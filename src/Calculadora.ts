


class OperacionesMatematicas {
  agregar(x: number, y: number): number {
    return x + y;
  }

  quitar(x: number, y: number): number {
    return x - y;
  }

  producto(x: number, y: number): number {
    return x * y;
  }

  cociente(x: number, y: number): number {
    if (y === 0) {
      throw new Error("No es posible dividir por cero");
    }
    return x / y;
  }

  ejecutar(tipo: string, x: number, y: number): number {
    switch (tipo) {
      case "agregar":
        return this.agregar(x, y);
      case "quitar":
        return this.quitar(x, y);
      case "producto":
        return this.producto(x, y);
      case "cociente":
        return this.cociente(x, y);
      default:
        throw new Error("Tipo de operación no reconocido");
    }
  }
}

const op = new OperacionesMatematicas();

console.log("Suma:", op.ejecutar("agregar", 18, 1));
console.log("Resta:", op.ejecutar("quitar", 590, 500));
console.log("Multiplicación:", op.ejecutar("producto", 100, 5));
console.log("División:", op.ejecutar("cociente", 10, 5));
