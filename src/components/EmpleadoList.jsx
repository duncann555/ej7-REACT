import EmpleadoRow from "./EmpleadoRow";
import empleados from "../empleados";
import { Container, Card } from "react-bootstrap";

const EmpleadoList = () => {
  return (
    <Container className="mt-4">
      <Card className="shadow">
        <Card.Header as="h4" className="bg-primary text-white text-center">
          Lista de Empleados
        </Card.Header>
        <Card.Body>
          {empleados.map((empleado) => (
            <EmpleadoRow key={empleado.id} empleado={empleado} />
          ))}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default EmpleadoList;
