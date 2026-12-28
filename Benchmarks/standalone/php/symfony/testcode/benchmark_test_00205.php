<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $panel = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($panel) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $samplePart = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($samplePart->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
