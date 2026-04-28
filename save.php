session_start();
$user_id = $_SESSION["user_id"];   // important

$name = $_POST["name"];
$card_number = $_POST["card_number"];
$cvv = $_POST["cvv"];
$amount = $_POST["amount"];
$type = $_POST["type"];
$date = $_POST["date"];

$conn = new mysqli("localhost", "root", "", "bank");

$sql = "INSERT INTO transactions (user_id, name, card_number, cvv, amount, type, date)
        VALUES ('$user_id', '$name', '$card_number', '$cvv', '$amount', '$type', '$date')";

$conn->query($sql);
echo "OK";
