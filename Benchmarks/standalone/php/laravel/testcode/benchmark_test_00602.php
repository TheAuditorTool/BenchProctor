<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $chacha = new \phpseclib4\Crypt\ChaCha20();
        $chacha->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chacha->setNonce($nonce = random_bytes(12));
        $chacha->enablePoly1305();
        $ciphertext = $nonce . $chacha->encrypt((string)$data) . $chacha->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
