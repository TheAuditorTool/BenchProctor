<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'customers_', path: '/customers')]
class PublishCustomersController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishCustomers(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $phrase = preg_split('/\s+/', $userInput);
        $data = implode(' ', $phrase);
        $peerField = (string) $request->query->get('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_region', $peerField);
        $noticeRow = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $noticeRow]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
