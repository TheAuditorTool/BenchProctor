<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendListingsController
{
    public function extendListings(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $content = preg_split('/\s+/', $userInput);
        $data = implode(' ', $content);
        $noticePart = new \phpseclib3\Crypt\Hash('sha256');
        $noticePart->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($noticePart->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
