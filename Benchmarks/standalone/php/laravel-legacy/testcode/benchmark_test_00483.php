<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RatePlansController
{
    public function ratePlans(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $draft = base64_decode((string)$data, true) ?: '';
        $fragmentEntry = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($draft, 12), '', substr($draft, 0, 12), $fragmentEntry);
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
