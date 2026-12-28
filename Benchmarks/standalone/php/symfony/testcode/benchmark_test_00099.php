<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'dispatches_', path: '/dispatches')]
class NotifyDispatchesController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyDispatches(Request $request)
    {
        $userInput = $request->getContent();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            return new Response((new \Twig\Environment(new \Twig\Loader\ArrayLoader(['heading.html.twig' => '<h2>{{ heading }}</h2>'])))->render('heading.html.twig', ['heading' => $peerField]), 200, ['Content-Type' => 'text/html']);
        }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
