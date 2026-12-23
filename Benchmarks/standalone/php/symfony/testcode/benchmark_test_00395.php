<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $field = explode(',', $userInput);
        $data = implode(' ', $field);
        $excerptTile = new \phpseclib4\Crypt\AES('gcm');
        $excerptTile->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $excerptTile->setNonce($element = random_bytes(12));
        $ciphertext = $element . $excerptTile->encrypt((string)$data) . $excerptTile->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
