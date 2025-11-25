<?php
session_start();
$msg = "";

if(isset($_POST['email'])){
    $data = [
        "email" => $_POST['email'],
        "password" => $_POST['password'],
        "name" => $_POST['name']
    ];

    // Send to Node API
    $ch = curl_init("http://localhost:3000/api/register");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);

    // IMPORTANT: send as URL encoded
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Content-Type: application/x-www-form-urlencoded"
    ]);

    $res = curl_exec($ch);
    $json = json_decode($res, true);

    if($json["success"]){
        // Redirect to login page
        header("Location: login.php?registered=1");
        exit;
    } else {
        $msg = "Registration failed!";
    }
}
?>

<form method="post">
Name: <input name="name"><br>
Email: <input name="email"><br>
Password: <input name="password"><br>
<button>Register</button>
</form>

<?= $msg ?>
