<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateVouchersController
{
    public function updateVouchers(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $sealed = base64_decode((string)$data, true) ?: '';
        $aeadKey = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($sealed, 12), '', substr($sealed, 0, 12), $aeadKey);
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
