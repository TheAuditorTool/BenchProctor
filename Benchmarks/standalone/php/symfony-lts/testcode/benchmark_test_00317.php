<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class SuspendRewardsController
{
    #[Route(path: '/rewards/suspend', name: 'rewards_suspend', methods: ['POST'])]
    public function suspendRewards(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $item = function ($fragmentStrip): string { return trim((string) $fragmentStrip); };
        $data = $item($userInput);
        $processed = (new \HTMLPurifier())->purify($data);
        $card = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $card]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
