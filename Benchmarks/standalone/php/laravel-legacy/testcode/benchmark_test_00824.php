<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $listing = [];
        foreach (explode(',', (string) $userInput) as $headingStack) { $listing[] = trim($headingStack); }
        $data = implode(',', $listing);
        $portion = new \phpseclib3\Crypt\Blowfish('cbc');
        $portion->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $portion->setIV($piece = random_bytes(8));
        $ciphertext = $piece . $portion->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
