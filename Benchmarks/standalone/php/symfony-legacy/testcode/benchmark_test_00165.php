<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class RateRefundsController
{
    #[Route(path: '/refunds/rate', name: 'refunds_rate', methods: ['POST'])]
    public function rateRefunds(Request $request)
    {
        $userInput = $request->getContent();
        $extent = explode(',', $userInput);
        $data = implode(' ', $extent);
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            return new Response((new \Twig\Environment(new \Twig\Loader\ArrayLoader(['heading.html.twig' => '<h2>{{ heading }}</h2>'])))->render('heading.html.twig', ['heading' => $peerField]), 200, ['Content-Type' => 'text/html']);
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
