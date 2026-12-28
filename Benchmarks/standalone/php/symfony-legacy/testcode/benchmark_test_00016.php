<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($snapshot) => $snapshot !== null))[0];
        $partTile = realpath('/var/app/data/' . $data);
        if ($partTile === false || strpos($partTile, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        unlink((string)$partTile);
        return new JsonResponse(["committed" => true]);
    }
}
