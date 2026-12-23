<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $chunk = base64_decode((string)$userInput, true) ?: '';
        $topicPart = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $claims = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($chunk, 12), '', substr($chunk, 0, 12), $topicPart);
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
