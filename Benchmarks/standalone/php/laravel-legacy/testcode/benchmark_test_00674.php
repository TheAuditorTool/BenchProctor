<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $draft = ['value' => $userInput];
        $data = $draft['value'] ?? '';
        $sampleRow = random_bytes(16);
        $listing = new \phpseclib3\Crypt\RC4();
        $listing->setKey(hash_hmac('sha256', $sampleRow, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $sampleRow . $listing->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
