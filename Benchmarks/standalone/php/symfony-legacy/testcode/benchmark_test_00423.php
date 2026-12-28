<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class ReopenPatientsController
{
    public function reopenPatients(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $passageField = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return new Response($passageField, 200, ['Content-Type' => 'text/html']);
        }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $extent = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $extent]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
