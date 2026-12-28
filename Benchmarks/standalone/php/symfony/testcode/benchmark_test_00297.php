<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PricePeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $field = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $field->payload;
        $partPanel = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $partPanel], 200);
    }
}
