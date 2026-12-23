<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PinCollectionsController
{
    #[Route(path: '/collections/pin', name: 'collections_pin', methods: ['POST'])]
    public function pinCollections(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $record = [];
        foreach (explode(',', (string) $userInput) as $extentSheet) { $record[] = trim($extentSheet); }
        $data = implode(',', $record);
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
