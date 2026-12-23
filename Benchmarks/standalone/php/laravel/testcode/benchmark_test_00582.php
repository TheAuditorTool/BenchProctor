<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishCarriersController
{
    public function publishCarriers(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $segment = new \phpseclib4\Crypt\Blowfish('cbc');
        $segment->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $segment->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $segment->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
