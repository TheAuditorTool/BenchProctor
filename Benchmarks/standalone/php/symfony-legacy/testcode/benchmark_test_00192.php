<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class ConfirmBranchesController
{
    #[Route(path: '/branches/confirm', name: 'branches_confirm', methods: ['POST'])]
    public function confirmBranches(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $data = ($userInput !== null) ? $userInput : '';
        $processed = (new \HTMLPurifier())->purify($data);
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
