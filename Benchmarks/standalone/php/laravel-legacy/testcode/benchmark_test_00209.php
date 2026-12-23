<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignCouponsController
{
    public function assignCoupons(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $caption = [];
        $caption[] = (string) $userInput;
        $data = implode('', $caption);
        $portionColumn = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $chunk = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $portionColumn . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $portionColumn, $chunk);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
