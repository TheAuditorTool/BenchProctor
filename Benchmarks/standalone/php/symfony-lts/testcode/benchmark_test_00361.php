<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitEventsController
{
    #[Route(path: '/events/split', name: 'events_split', methods: ['POST'])]
    public function splitEvents(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $sealed = base64_decode((string)$data, true) ?: '';
        $macKey = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $encKey = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $sealedBody = substr($sealed, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $sealedBody, $macKey, true), substr($sealed, -32)) ? openssl_decrypt(substr($sealedBody, 16), 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, substr($sealedBody, 0, 16)) : false;
        return new JsonResponse(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
