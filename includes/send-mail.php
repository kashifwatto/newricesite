<?php
// Update this email when deploying.
$to = 'info@datnghiaexport.com';
$subject = 'New Rice Quotation Request';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../contact.html');
    exit;
}

if (!empty($_POST['website'])) {
    header('Location: ../thank-you.html');
    exit;
}

function clean($value) { return trim(strip_tags((string)$value)); }

$name = clean($_POST['name'] ?? '');
$company = clean($_POST['company'] ?? '');
$country = clean($_POST['country'] ?? '');
$email = clean($_POST['email'] ?? '');
$phone = clean($_POST['phone'] ?? '');
$product = clean($_POST['productRequired'] ?? '');
$quantity = clean($_POST['quantity'] ?? '');
$message = clean($_POST['message'] ?? '');

if ($name === '' || $country === '' || $product === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: ../contact.html?status=invalid');
    exit;
}

$body = "New Rice Quotation Request\n\n" .
"Name: $name\nCompany: $company\nCountry: $country\nEmail: $email\nPhone: $phone\nProduct: $product\nQuantity: $quantity\nMessage:\n$message\n";
$headers = "From: Dat Nghia Website <no-reply@datnghiaexport.com>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";

$sent = mail($to, $subject, $body, $headers);
if ($sent) {
    header('Location: ../thank-you.html');
} else {
    header('Location: ../contact.html?status=error');
}
exit;
