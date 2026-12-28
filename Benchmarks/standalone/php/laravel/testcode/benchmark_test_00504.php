<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitVouchersController
{
    public function submitVouchers(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $summary = random_bytes(16);
        $tilePanel = new \phpseclib4\Crypt\RC4();
        $tilePanel->setKey(hash_hmac('sha256', $summary, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $summary . $tilePanel->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
