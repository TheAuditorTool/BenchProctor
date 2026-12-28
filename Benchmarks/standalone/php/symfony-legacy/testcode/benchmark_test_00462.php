<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SettleLocationsController
{
    public function settleLocations(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $caption = [];
        foreach (explode(',', (string) $userInput) as $notePanel) { $caption[] = trim($notePanel); }
        $data = implode(',', $caption);
        $memo = new \phpseclib3\Crypt\Hash('sha256');
        $memo->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($memo->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
