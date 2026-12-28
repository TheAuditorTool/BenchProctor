<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $summary) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $rowStack = random_bytes(32);
        $text = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $sampleRecord = hash('sha256', (string) $rowStack, true);
        $rowBlock = $text . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $text, $sampleRecord);
        openssl_public_encrypt($rowStack, $segmentGroup, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$segmentGroup];
        return response()->json(['sealed' => base64_encode($rowBlock), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
