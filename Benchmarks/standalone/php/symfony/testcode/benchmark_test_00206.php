<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'units_', path: '/units')]
class EstimateUnitsController
{
    #[Route('/estimate', methods: ['POST'])]
    public function estimateUnits(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        [, $claimsPart] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($claimsPart), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
