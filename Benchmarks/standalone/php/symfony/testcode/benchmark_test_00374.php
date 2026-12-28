<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'shifts_', path: '/shifts')]
class TransferShiftsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferShifts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $segment = [];
        $segment[] = (string) $userInput;
        $data = implode('', $segment);
        [, $postingGroup] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($postingGroup), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
