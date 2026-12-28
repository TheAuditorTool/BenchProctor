<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateParcelsController
{
    public function createParcels(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $note = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $note->payload;
        $remarkSlip = (int) $data;
        $excerpt = (int) ($remarkSlip + 1);
        return new JsonResponse(['allocated' => $excerpt], 200);
    }
}
