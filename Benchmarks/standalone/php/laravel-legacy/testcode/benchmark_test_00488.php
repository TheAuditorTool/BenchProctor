<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $caption = ['value' => $userInput];
        $data = $caption['value'] ?? '';
        $snapshotGroup = new \phpseclib3\Crypt\Blowfish('cbc');
        $snapshotGroup->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $snapshotGroup->setIV($memo = random_bytes(8));
        $ciphertext = $memo . $snapshotGroup->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
