<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/receipts/hold', methods: ['POST'])]
class HoldReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $clause = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($clause) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
