<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $chunk = base64_decode((string)$data, true) ?: '';
        $captionBatch = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $columnCard = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $listingUnit = substr($chunk, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $listingUnit, $captionBatch, true), substr($chunk, -32)) ? openssl_decrypt(substr($listingUnit, 16), 'aes-256-cbc', $columnCard, OPENSSL_RAW_DATA, substr($listingUnit, 0, 16)) : false;
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
