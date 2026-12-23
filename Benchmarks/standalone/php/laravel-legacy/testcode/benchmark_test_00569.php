<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = (!empty($userInput)) ? $userInput : '';
        $caption = random_bytes(16);
        $sheetPart = new \phpseclib3\Crypt\RC4();
        $sheetPart->setKey(hash_hmac('sha256', $caption, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $caption . $sheetPart->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
