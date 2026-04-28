<?php
session_start();
$user_id = $_SESSION["user_id"];

$conn = new mysqli("localhost", "root", "", "bank");

$sql = "SELECT name, amount, type, date FROM transactions WHERE user_id = $user_id";
$result = $conn->query($sql);

$data = [];
while($row = $result->fetch_assoc()){
    $data[] = $row;
}

echo json_encode($data);
?>
