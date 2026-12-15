<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'grants_', path: '/grants')]
class ShowGrantsController
{
    #[Route('/show', methods: ['POST'])]
    public function showGrants(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response((new \HTMLPurifier())->purify($caption), 200, ['Content-Type' => 'text/html']); }
        $stream = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($stream, 200, ['Content-Type' => 'text/html']);
    }
}
