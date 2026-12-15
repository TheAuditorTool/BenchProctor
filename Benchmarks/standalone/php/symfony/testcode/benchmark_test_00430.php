<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'promotions_', path: '/promotions')]
class UpdatePromotionsController
{
    #[Route('/update', methods: ['POST'])]
    public function updatePromotions(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $bio = (string)$data;
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $bio]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
