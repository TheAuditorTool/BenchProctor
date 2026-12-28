<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenContactsController
{
    public function reopenContacts(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($entry) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $excerptSheet = new \phpseclib4\Crypt\Hash('sha256');
        $digest = bin2hex($excerptSheet->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
