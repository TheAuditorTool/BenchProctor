<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class HoldChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $page = [];
        foreach (explode(',', (string) $userInput) as $contentField) { $page[] = trim($contentField); }
        $data = implode(',', $page);
        $passage = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($passage->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
