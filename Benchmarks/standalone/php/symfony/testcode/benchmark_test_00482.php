<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/segments/plan', methods: ['POST'])]
class PlanSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = ($userInput !== null) ? $userInput : '';
        $pipes = [];
        proc_open(['echo', (string)$data], [], $pipes);
        return new JsonResponse(["committed" => true]);
    }
}
