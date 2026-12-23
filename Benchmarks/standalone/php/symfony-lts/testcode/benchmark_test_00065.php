<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CloseAppointmentsController
{
    public function closeAppointments(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $snapshot = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $snapshot]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
