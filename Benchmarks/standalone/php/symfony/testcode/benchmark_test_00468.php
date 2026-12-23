<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $title = new \phpseclib4\Crypt\Hash('sha256');
        $title->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($title->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
