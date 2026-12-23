<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class BatchTrainingsController
{
    #[Route(path: '/trainings/batch', name: 'trainings_batch', methods: ['POST'])]
    public function batchTrainings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $record = max(0, min((int)$userInput, 1048576));
        $tileLine = (int) $record;
        $tile = (int) ($tileLine + 1);
        return new JsonResponse(['allocated' => $tile], 200);
    }
}
