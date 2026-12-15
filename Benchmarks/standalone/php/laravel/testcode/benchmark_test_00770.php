<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReschedulePortfoliosController
{
    public function reschedulePortfolios(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $sealed = base64_decode((string)$data, true) ?: '';
        $macKey = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $encKey = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $sealedBody = substr($sealed, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $sealedBody, $macKey, true), substr($sealed, -32)) ? openssl_decrypt(substr($sealedBody, 16), 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, substr($sealedBody, 0, 16)) : false;
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
