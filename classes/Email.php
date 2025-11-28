<?php

namespace Classes;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

class Email
{
    protected $email;
    protected $nombre;
    protected $token;

    public function __construct($email, $nombre, $token)
    {
        $this->email = $email;
        $this->nombre = $nombre;
        $this->token = $token;
    }

    public function enviarConfirmacion()
    {
        $mail = new PHPMailer(true);

        try {
            $mail->isSMTP();
            $mail->Host       = 'smtp.gmail.com';
            $mail->SMTPAuth   = true;
            $mail->Username   = 'marcozrazo255@gmail.com';          //es tu  gmail institucional de preferencia
            $mail->Password   = 'tzhf epzj detx hrhm';  //esta la obtienes en la configuración du gmail
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port       = 587;

            $mail->setFrom('marcozrazo255@gmail.com', 'AppSalon');
            $mail->addAddress($this->email, $this->nombre);

            $mail->isHTML(true);
            $mail->Subject = 'Confirma tu cuenta';
            $mail->Body    = "<html>
                                <p>Hola <b>{$this->nombre}</b>, confirma tu cuenta en AppSalon.</p>
                                <p>Presiona el siguiente enlace para confirmar tu cuenta:</p>
                                <a href='" . $_ENV['APP_URL'] . "/confirmar-cuenta?token=" . $this->token . "'>Confirmar Cuenta</a>
                                <p>Si no solicitaste esta cuenta, puedes ignorar este mensaje.</p>
                              </html>";
            $mail->AltBody = "Hola " . $this->nombre . ", has solicitado reestablecer tu password. Visita el siguiente enlace para reestablecer tu password: " . $_ENV['APP_URL'] . "/recuperar?token=" . $this->token;
            $mail->send();
        } catch (Exception $e) {
            echo "Error al enviar el correo: {$mail->ErrorInfo}";
        }
    }
}
