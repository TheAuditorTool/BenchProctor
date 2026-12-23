<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/subscriptions/estimate', methods: ['POST'])]
class EstimateSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $chunk = function ($draftExtent): string { return trim((string) $draftExtent); };
        $data = $chunk($userInput);
        $page = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $page]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
