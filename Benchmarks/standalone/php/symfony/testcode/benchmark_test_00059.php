<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ListVendorsController
{
    #[Route(path: '/vendors/list', name: 'vendors_list', methods: ['POST'])]
    public function listVendors(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $bio = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $bio]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
