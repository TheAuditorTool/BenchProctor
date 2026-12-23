<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $memo = ['value' => $userInput];
        $data = $memo['value'] ?? '';
        $columnBlock = new \phpseclib3\Crypt\AES('gcm');
        $columnBlock->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $columnBlock->setNonce($chunk = random_bytes(12));
        $ciphertext = $chunk . $columnBlock->encrypt((string)$data) . $columnBlock->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
