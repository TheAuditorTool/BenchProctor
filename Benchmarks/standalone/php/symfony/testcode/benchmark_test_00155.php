<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/courses/activate', methods: ['POST'])]
class ActivateCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = (int) $userInput;
        $segmentSheet = (int) ($clause + 1);
        return new JsonResponse(['allocated' => $segmentSheet], 200);
    }
}
