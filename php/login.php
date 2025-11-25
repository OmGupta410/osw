<?php
session_start();
if(isset($_POST['email'])){
if($_POST['captcha'] != $_SESSION['cap']){
$msg = "Wrong captcha!";
}else{
$data = [
"email"=> $_POST['email'],
"password"=> $_POST['password']
];
$ch = curl_init("http://localhost:3000/api/login");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/x-www-form-urlencoded"
]);

$res = curl_exec($ch);
$msg = $res;
 $json = json_decode($res, true);

 if($json["success"]){
            // Redirect to Express HOME PAGE
            header("Location: http://localhost:3000/");
            exit;
        } else {
            $msg = "Invalid email or password!";
        }
}
}
?>
<form method="post">
Email:<input name="email"><br>
Password:<input name="password"><br>
<img src="captcha.php"><br>
Enter Captcha:<input name="captcha"><br>
<button>Login</button>
</form>
<?= $msg ?? "" ?>