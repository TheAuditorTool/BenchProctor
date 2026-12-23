<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UpdateDiscountsController
{
    public function updateDiscounts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = base64_decode((string)$userInput, true) ?: '';
        $pieceLine = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $clause = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($outline, 12), '', substr($outline, 0, 12), $pieceLine);
        return new JsonResponse(['claims' => $clause === false ? null : json_decode($clause, true)], 200);
    }
}
