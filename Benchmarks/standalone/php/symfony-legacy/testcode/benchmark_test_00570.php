<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class PublishCarriersController
{
    #[Route(path: '/carriers/publish', name: 'carriers_publish', methods: ['POST'])]
    public function publishCarriers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $data = ($userInput !== null) ? $userInput : '';
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
