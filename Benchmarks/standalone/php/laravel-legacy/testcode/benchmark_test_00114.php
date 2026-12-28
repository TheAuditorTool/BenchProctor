<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldKitsController
{
    public function holdKits(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $portion = new \phpseclib3\Crypt\Blowfish('cbc');
        $portion->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $portion->setIV($titleRow = random_bytes(8));
        $ciphertext = $titleRow . $portion->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
