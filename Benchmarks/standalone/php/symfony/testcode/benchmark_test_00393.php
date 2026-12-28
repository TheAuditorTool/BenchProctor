<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ResumeClaimsController
{
    #[Route(path: '/claims/resume', name: 'claims_resume', methods: ['POST'])]
    public function resumeClaims(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cardPiece): string => strtoupper($cardPiece[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_label', $peerField);
        $listing = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $listing]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
