<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendReservationsController
{
    public function suspendReservations(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $item) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $slotColumn = random_bytes(32);
        $block = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $cellBatch = hash('sha256', (string) $slotColumn, true);
        $quoteSheet = $block . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $block, $cellBatch);
        openssl_public_encrypt($slotColumn, $quoteRecord, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$quoteRecord];
        return new JsonResponse(['sealed' => base64_encode($quoteSheet), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
