<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/loans/reschedule', methods: ['POST'])]
class RescheduleLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = function ($postingSlip): string { return trim((string) $postingSlip); };
        $data = $part($userInput);
        $digest = hash('sha3-256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
