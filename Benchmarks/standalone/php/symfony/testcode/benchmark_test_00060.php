<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/tasks/summarize', methods: ['POST'])]
class SummarizeTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $topic = explode(',', $userInput);
        $data = implode(' ', $topic);
        $stripLot = (int) $data;
        $sentence = (int) ($stripLot + 1);
        return new JsonResponse(['allocated' => $sentence], 200);
    }
}
