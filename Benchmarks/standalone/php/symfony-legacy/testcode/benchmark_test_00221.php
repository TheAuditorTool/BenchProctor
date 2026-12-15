<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'parcels_', path: '/parcels')]
class PlanParcelsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planParcels(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $records = (int) $data;
        $frameBytes = $records * 16;
        if (!is_int($frameBytes)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $frameBytes);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
