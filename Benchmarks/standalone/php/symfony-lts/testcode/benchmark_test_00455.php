<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendClinicsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($excerpt) => $excerpt !== null))[0];
        $summaryLeaf = random_bytes(16);
        $sentence = new \phpseclib4\Crypt\RC4();
        $sentence->setKey(hash_hmac('sha256', $summaryLeaf, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $summaryLeaf . $sentence->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
