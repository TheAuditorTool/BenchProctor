<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ScheduleWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            return new Response((new \Twig\Environment(new \Twig\Loader\ArrayLoader(['heading.html.twig' => '<h2>{{ heading }}</h2>'])))->render('heading.html.twig', ['heading' => $peerField]), 200, ['Content-Type' => 'text/html']);
        }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
