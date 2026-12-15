<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/patients/list', methods: ['POST'])]
class ListPatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response(\Parsedown::instance()->setSafeMode(true)->text($caption), 200, ['Content-Type' => 'text/html']); }
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $data]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
