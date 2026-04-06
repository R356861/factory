import { useContext, useMemo, useState } from "react";
import { DataContext } from "../context/DataContext";
import { Container, Table, Row, Col, Card, Form } from "react-bootstrap";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
function Dashboard() {

  const { inventory = [], orders = [] } = useContext(DataContext);

  const [categoryFilter, setCategoryFilter] = useState("All");

  
  const totalStock = inventory.reduce((sum, i) => sum + i.stock, 0);

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((sum, o) => {
    const item = inventory.find(i => i.item == o.product);
    return sum + (item ? item.price * o.quantity : 0);
  }, 0);

  const lowStock = inventory.filter(i => i.stock < 20);

  const filteredInventory = useMemo(() => {
    if (categoryFilter === "All") return inventory;
    return inventory.filter(i => i.category === categoryFilter);
  }, [inventory, categoryFilter]);

  const chartData = filteredInventory.map(i => ({
    name: i.item,
    stock: i.stock
  }));

  return (
    <Container fluid className="mt-4">

      <h2>📊 Smart Dashboard</h2>

      {/* 🔹 KPI Cards */}
      <Row className="mb-4">
        <Col md={3}><Card body>Total Stock: {totalStock}</Card></Col>
        <Col md={3}><Card body>Total Orders: {totalOrders}</Card></Col>
        <Col md={3}><Card body>Revenue: ₹{totalRevenue}</Card></Col>
        <Col md={3}><Card body>Low Stock Items: {lowStock.length}</Card></Col>
      </Row>

      {/* 🔹 Filter */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Select onChange={(e) => setCategoryFilter(e.target.value)}>
            <option>All</option>
            {[...new Set(inventory.map(i => i.category))].map((cat, i) => (
              <option key={i}>{cat}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* 🔹 Inventory Table */}
      <Row>
        <Col md={12}>
          <Card>
            <Card.Body>
              <Card.Title>Inventory</Card.Title>

              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Price</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInventory.map((i, idx) => (
                    <tr key={idx}>
                      <td>{i.item}</td>
                      <td>{i.category}</td>
                      <td style={{ color: i.stock < 20 ? "red" : "black" }}>
                        {i.stock}
                      </td>
                      <td>₹{i.price}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* 🔹 Chart */}
      <Row className="mt-4">
        <Col md={12}>
          <Card>
            <Card.Body>
              <Card.Title>Stock Distribution</Card.Title>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="stock" />
                </BarChart>
              </ResponsiveContainer>

            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
}

export default Dashboard;