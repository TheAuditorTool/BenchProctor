<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListReviewsController
{
    public function listReviews(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $strip = base64_decode((string)$data, true) ?: '';
        $sheetLine = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($strip, 12), '', substr($strip, 0, 12), $sheetLine);
        return new JsonResponse(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
