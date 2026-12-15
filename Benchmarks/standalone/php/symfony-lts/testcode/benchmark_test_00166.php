<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PlanDepositsController
{
    #[Route(path: '/deposits/plan', name: 'deposits_plan', methods: ['POST'])]
    public function planDeposits(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
