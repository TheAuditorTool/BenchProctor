<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class PublishTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $portion = explode(',', $userInput);
        $data = implode(' ', $portion);
        $tileRow = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $tileRow]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
