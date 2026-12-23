<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/inspections/plan', methods: ['POST'])]
class PlanInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $note = $request->files->get((string)$data);
        $detailPart = $note->getClientOriginalName();
        return new JsonResponse(['name' => $detailPart], 200);
    }
}
