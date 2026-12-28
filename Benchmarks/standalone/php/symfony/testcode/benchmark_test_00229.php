<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'leases_', path: '/leases')]
class SummarizeLeasesController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeLeases(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $memo = $request->files->get((string)$data);
        if ($memo === null) { return new JsonResponse(["error" => "not found"], 404); }
        $cardUnit = $memo->getClientOriginalName();
        return new JsonResponse(['name' => $cardUnit], 200);
    }
}
