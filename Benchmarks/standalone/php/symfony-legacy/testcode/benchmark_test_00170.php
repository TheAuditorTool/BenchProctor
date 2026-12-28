<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveTransfersController
{
    public function reserveTransfers(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $partSheet = preg_split('/\s+/', $userInput);
        $data = implode(' ', $partSheet);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
