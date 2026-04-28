<?php
$conn = new mysqli("localhost", "root", "", "bank_system");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
echo "Connected successfully to bank_system!";
$conn->close();
?>
