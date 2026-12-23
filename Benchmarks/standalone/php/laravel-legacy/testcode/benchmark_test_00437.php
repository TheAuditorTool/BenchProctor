<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $sheet = random_bytes(16);
        $columnBlock = new \phpseclib3\Crypt\RC4();
        $columnBlock->setKey(hash_hmac('sha256', $sheet, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $sheet . $columnBlock->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
