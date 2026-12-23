<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class AssignVenuesController
{
    public function assignVenues(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $strip = random_bytes(16);
        $draftPanel = new \phpseclib4\Crypt\RC4();
        $draftPanel->setKey(hash_hmac('sha256', $strip, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $strip . $draftPanel->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
