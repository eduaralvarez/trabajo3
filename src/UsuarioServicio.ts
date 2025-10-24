interface Cliente {
  codigo: number;
  nombreCompleto: string;
  correo: string;
  disponible: boolean;
}

class GestorClientes {
  private clientes: Cliente[] = [];

  registrar(cliente: Cliente): void {
    this.clientes.push(cliente);
  }

  suspender(codigo: number): void {
    const cliente = this.clientes.find((c) => c.codigo === codigo);
    if (cliente) {
      cliente.disponible = false;
      console.log(`Cliente ${cliente.nombreCompleto} ha sido suspendido.`);
    } else {
      console.log(`Cliente con código ${codigo} no fue encontrado.`);
    }
  }

  mostrarDisponibles(): Cliente[] {
    return this.clientes.filter((c) => c.disponible);
  }
}

const gestor = new GestorClientes();
gestor.registrar({
  codigo: 1,
  nombreCompleto: "Laura Gómez",
  correo: "lauragomez@example.com",
  disponible: true,
});
gestor.registrar({
  codigo: 2,
  nombreCompleto: "Carlos Pérez",
  correo: "carlosperez@example.com",
  disponible: true,
});
gestor.registrar({
  codigo: 3,
  nombreCompleto: "Andrea López",
  correo: "andrealopez@example.com",
  disponible: true,
});

gestor.suspender(3);
console.log("Clientes actualmente disponibles:");
console.log(gestor.mostrarDisponibles());
