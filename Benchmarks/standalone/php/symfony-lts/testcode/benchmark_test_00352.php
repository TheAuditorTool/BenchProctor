<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/courses/pause', methods: ['POST'])]
class PauseCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response(\Parsedown::instance()->setSafeMode(true)->text($caption), 200, ['Content-Type' => 'text/html']); }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
