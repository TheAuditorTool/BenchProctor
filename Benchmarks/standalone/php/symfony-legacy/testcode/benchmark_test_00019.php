<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'shifts_', path: '/shifts')]
class FinalizeShiftsController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeShifts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $note = (int) $data;
        $subjectBatch = $note + 1;
        if (!is_int($subjectBatch)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $subjectBatch], 200);
    }
}
