<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendForecastsController
{
    public function extendForecasts(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $portionColumn = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $portionColumn['value'];
        $phraseLot = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $memoTile = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $phraseLot . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $phraseLot, $memoTile);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
