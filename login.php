<?php
session_start();

$conn = new mysqli("localhost", "root", "Passw0rd", "bank_system");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $user = $_POST["username"];
    $pass = $_POST["password"];

    $sql = "SELECT id FROM users WHERE username='$user' AND password='$pass'";
    $result = $conn->query($sql);

    if ($result && $result->num_rows === 1) {
        $_SESSION["user_id"] = $result->fetch_assoc()["id"];
        echo "success"; // very important for fetch()
    } else {
        echo "Invalid";
    }
}
?>
