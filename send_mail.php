<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "quraanacademy425@gmail.com"; 
    $subject = "رسالة جديدة من موقع بالقرآن نحيا";

    $first_name = htmlspecialchars($_POST['first_name']);
    $last_name = htmlspecialchars($_POST['last_name']);
    $phone = htmlspecialchars($_POST['phone']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $body = "
    الاسم: $first_name $last_name\n
    رقم الواتساب: $phone\n
    البريد الإلكتروني: $email\n
    الرسالة:\n$message
    ";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo "success";
    } else {
        echo "error";
    }
}
?>
