<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class PricePatientsController
{
    #[Route('/price', methods: ['POST'])]
    public function pricePatients(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $data = str_replace("\0", '', $userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $fragment = new \Twig\Markup((string)$processed, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $fragment]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
