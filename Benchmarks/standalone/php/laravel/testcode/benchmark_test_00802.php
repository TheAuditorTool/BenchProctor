<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = explode(',', $userInput);
        $data = implode(' ', $segment);
        $textLot = new \phpseclib4\Crypt\Blowfish('cbc');
        $textLot->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $textLot->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $textLot->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
