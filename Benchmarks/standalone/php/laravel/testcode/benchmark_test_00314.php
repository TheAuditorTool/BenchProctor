<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $envelopeIv = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sealed, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $envelopeIv);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
