<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenTenantsController
{
    public function reopenTenants(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $card = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $listingField = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $card . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $card, $listingField);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
