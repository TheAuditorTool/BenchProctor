<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseReceiptsController
{
    public function pauseReceipts(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $caption = random_bytes(16);
        $remarkSheet = new \phpseclib4\Crypt\RC4();
        $remarkSheet->setKey(hash_hmac('sha256', $caption, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $caption . $remarkSheet->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
