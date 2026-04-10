"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Empleado = {
  id: number;
  nombre: string;
  puesto: string;
  salario: number;
};

export default function Page() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [nombre, setNombre] = useState("");
  const [puesto, setPuesto] = useState("");
  const [salario, setSalario] = useState("");

  useEffect(() => {
    obtenerEmpleados();
  }, []);

  const obtenerEmpleados = async () => {
    const { data, error } = await supabase.from("empleados").select("*");

    if (error) {
      console.log(error);
      return;
    }

    setEmpleados(data as Empleado[]);
  };

  const agregarEmpleado = async () => {
    const { error } = await supabase.from("empleados").insert([
      {
        nombre,
        puesto,
        salario: Number(salario),
      },
    ]);

    if (error) {
      console.log(error);
      return;
    }

    setNombre("");
    setPuesto("");
    setSalario("");
    obtenerEmpleados();
  };

  const eliminarEmpleado = async (id: number) => {
    const { error } = await supabase.from("empleados").delete().eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    obtenerEmpleados();
  };

  const editarEmpleado = async (id: number) => {
    const nuevoNombre = prompt("Nuevo nombre");
    const nuevoPuesto = prompt("Nuevo puesto");
    const nuevoSalario = prompt("Nuevo salario");

    if (!nuevoNombre || !nuevoPuesto || !nuevoSalario) return;

    const { error } = await supabase
      .from("empleados")
      .update({
        nombre: nuevoNombre,
        puesto: nuevoPuesto,
        salario: Number(nuevoSalario),
      })
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }

    obtenerEmpleados();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD Empleados</h1>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Puesto"
        value={puesto}
        onChange={(e) => setPuesto(e.target.value)}
      />
      <input
        type="number"
        placeholder="Salario"
        value={salario}
        onChange={(e) => setSalario(e.target.value)}
      />
      <button onClick={agregarEmpleado}>Agregar</button>

      <ul>
        {empleados.map((empleado) => (
          <li key={empleado.id}>
            {empleado.nombre} - {empleado.puesto} - ${empleado.salario}
            <button onClick={() => editarEmpleado(empleado.id)}>Editar</button>
            <button onClick={() => eliminarEmpleado(empleado.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}