import { Row, Col, Badge } from "react-bootstrap";
import EmpleadoAvatar from "./EmpleadoAvatar";

const EmpleadoRow = ({ empleado }) => {
  return (
    <Row className="align-items-center border-bottom py-3">
      <Col xs="auto">
        <EmpleadoAvatar pic={empleado.pic} fullName={empleado.fullName} />
      </Col>
      <Col>
        <h5 className="mb-0">{empleado.fullName}</h5>
        <small className="text-muted">{empleado.title}</small>
        <div>
          <Badge bg={
            empleado.department === "Business"
              ? "info"
              : empleado.department === "Marketing"
              ? "primary"
              : "success"
          }>
            {empleado.department}
          </Badge>
        </div>
      </Col>
    </Row>
  );
};

export default EmpleadoRow;
