<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizePortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $blowfish = new \phpseclib3\Crypt\Blowfish('cbc');
        $blowfish->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blowfish->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $blowfish->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
