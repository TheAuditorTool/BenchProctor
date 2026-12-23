<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class PlanLessonsController
{
    #[Route(path: '/lessons/plan', name: 'lessons_plan', methods: ['POST'])]
    public function planLessons(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $content = (int) $data;
        $sentenceLot = intval($content * 1999);
        return new JsonResponse(['line_total_cents' => $sentenceLot], 200);
    }
}
