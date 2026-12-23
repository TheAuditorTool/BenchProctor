<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PinListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $part = preg_split('/\s+/', $userInput);
        $data = implode(' ', $part);
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $passageCard = '/var/app/data/' . $data;
        file_put_contents((string)$passageCard, 'data');
        return new JsonResponse(["tag" => $peerField, "committed" => true]);
    }
}
