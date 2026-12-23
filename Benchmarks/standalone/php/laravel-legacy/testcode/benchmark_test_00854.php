<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $caption = [];
        $caption[] = (string) $userInput;
        $data = implode('', $caption);
        $draftRecord = new \phpseclib3\Crypt\Blowfish('cbc');
        $draftRecord->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $draftRecord->setIV($chunk = random_bytes(8));
        $ciphertext = $chunk . $draftRecord->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
