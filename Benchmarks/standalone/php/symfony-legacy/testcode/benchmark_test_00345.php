<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class RestoreMembershipsController
{
    #[Route(path: '/memberships/restore', name: 'memberships_restore', methods: ['POST'])]
    public function restoreMemberships(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            $detail = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($detail, 200, ['Content-Type' => 'text/html']);
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
