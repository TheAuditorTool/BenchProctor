<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $record = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $record->value();
        $listingRow = str_replace('../', '', (string) $data);
        $fragment = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$listingRow);
        return new JsonResponse(['moved' => $fragment], 200);
    }
}
