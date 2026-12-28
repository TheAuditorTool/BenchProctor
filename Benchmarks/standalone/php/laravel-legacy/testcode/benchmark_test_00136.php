<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendWishlistsController
{
    public function suspendWishlists(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $topic = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $postingLot = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $clause = random_bytes(16);
        $sentenceSlip = $clause . openssl_encrypt((string)$data, 'aes-256-cbc', $topic, OPENSSL_RAW_DATA, $clause);
        $ciphertext = $sentenceSlip . hash_hmac('sha256', $sentenceSlip, $postingLot, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
