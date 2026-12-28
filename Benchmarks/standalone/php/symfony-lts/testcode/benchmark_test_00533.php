<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PlanQuotesController
{
    #[Route(path: '/quotes/plan', name: 'quotes_plan', methods: ['POST'])]
    public function planQuotes(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            return new Response((new \Twig\Environment(new \Twig\Loader\ArrayLoader(['heading.html.twig' => '<h2>{{ heading }}</h2>'])))->render('heading.html.twig', ['heading' => $peerField]), 200, ['Content-Type' => 'text/html']);
        }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $slot = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $slot]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
