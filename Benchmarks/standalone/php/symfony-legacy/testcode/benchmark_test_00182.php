<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class UpdateReviewsController
{
    #[Route(path: '/reviews/update', name: 'reviews_update', methods: ['POST'])]
    public function updateReviews(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $slot = [];
        foreach (explode(',', (string) $userInput) as $sectionGroup) { $slot[] = trim($sectionGroup); }
        $data = implode(',', $slot);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $processed]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
