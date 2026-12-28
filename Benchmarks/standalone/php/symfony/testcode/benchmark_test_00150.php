<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'expenses_', path: '/expenses')]
class RescheduleExpensesController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleExpenses(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = hex2bin($userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
