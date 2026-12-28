<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = random_bytes(16);
        $quoteUnit = new \phpseclib3\Crypt\RC4();
        $quoteUnit->setKey(hash_hmac('sha256', $listing, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $listing . $quoteUnit->encrypt((string)$userInput);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
