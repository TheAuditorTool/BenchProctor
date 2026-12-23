<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApprovePackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $field = random_bytes(32);
        $textStrip = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $phrase = hash('sha256', (string) $field, true);
        $topic = $textStrip . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $textStrip, $phrase);
        openssl_public_encrypt($field, $element, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$element];
        return new JsonResponse(['sealed' => base64_encode($topic), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
