<?php
session_start(); // REQUIRED to access logged-in user ID

// CHECK IF USER IS LOGGED IN
if (!isset($_SESSION["user_id"])) {
    die("Unauthorized: Login required");
}

$user_id = $_SESSION["user_id"]; // CURRENT USER ID

$input = json_decode(file_get_contents("php://input"), true);

$conn = new mysqli("localhost", "root", "Passw0rd", "bank_system");
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name = $conn->real_escape_string($input['name']);
$account_number = $conn->real_escape_string($input['account_number']);
$card_number = $conn->real_escape_string($input['card_number']);
$cvv = $conn->real_escape_string($input['cvv']);
$address = $conn->real_escape_string($input['address']);
$amount = (int)$input['amount'];
$type = $conn->real_escape_string($input['type']);
$date = $conn->real_escape_string($input['date']);

$sql = "INSERT INTO transactions 
(user_id, user_name, account_number, card_number, cvv, address, amount, type, date) 
VALUES ($user_id, '$name', '$account_number', '$card_number', '$cvv', '$address', $amount, '$type', '$date')";

if ($conn->query($sql) === TRUE) {
    echo "Transaction saved!";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
