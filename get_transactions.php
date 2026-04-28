<?php
$conn = new mysqli("localhost", "root", "Passw0rd", "bank_system");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$user = $_GET['user'];

$stmt = $conn->prepare("SELECT * FROM transactions WHERE user_name = ?");
$stmt->bind_param("s", $user);
$stmt->execute();

$result = $stmt->get_result();
$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
$stmt->close();
$conn->close();
?>
