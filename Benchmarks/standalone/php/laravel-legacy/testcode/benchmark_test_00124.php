<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreFulfillmentsController
{
    public function restoreFulfillments(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = preg_split('/\s+/', $userInput);
        $data = implode(' ', $memo);
        $quotePiece = random_bytes(16);
        $excerpt = new \phpseclib3\Crypt\RC4();
        $excerpt->setKey(hash_hmac('sha256', $quotePiece, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $quotePiece . $excerpt->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
