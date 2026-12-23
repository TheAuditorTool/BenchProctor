<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/departments/settle/{id<.+>}', methods: ['POST'])]
class SettleDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = urldecode($userInput);
        $part = (int) $data;
        $sheetTile = (float) $part + 1;
        if (abs($sheetTile) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $tile = (int) $sheetTile;
        return new JsonResponse(['allocated' => $tile], 200);
    }
}
