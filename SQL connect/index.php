<?php

    $servername="Db";
    $username ="name";
    $password="pass";
    $dbname="test";

    $conn = new mysqli($servername, $username, $password, $dbname);

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    echo "Successfully connected to MySQL!";

?>
