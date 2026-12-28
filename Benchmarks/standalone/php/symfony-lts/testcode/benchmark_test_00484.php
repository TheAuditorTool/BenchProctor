<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class TransferInspectionsController
{
    #[Route(path: '/inspections/transfer/{id<.+>}', name: 'inspections_transfer', methods: ['POST'])]
    public function transferInspections(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $fragment = explode(',', $userInput);
        $data = implode(' ', $fragment);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
