<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $chunkExtent = base64_decode((string)$data, true) ?: '';
        $sentenceField = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($chunkExtent, 12), '', substr($chunkExtent, 0, 12), $sentenceField);
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
