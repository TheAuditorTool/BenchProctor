<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $content = base64_decode((string)$data, true) ?: '';
        $paragraphTile = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($content, 12), '', substr($content, 0, 12), $paragraphTile);
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
