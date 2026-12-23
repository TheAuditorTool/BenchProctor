<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackPricesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = [];
        foreach (explode(',', (string) $userInput) as $sheetLot) { $segment[] = trim($sheetLot); }
        $data = implode(',', $segment);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
