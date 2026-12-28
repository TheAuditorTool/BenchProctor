<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveAddressesController
{
    public function approveAddresses(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $portion = random_bytes(16);
        $listingRecord = new \phpseclib3\Crypt\RC4();
        $listingRecord->setKey(hash_hmac('sha256', $portion, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $portion . $listingRecord->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
