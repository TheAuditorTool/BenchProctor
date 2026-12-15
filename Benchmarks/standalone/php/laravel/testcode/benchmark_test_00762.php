<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateRewardsController
{
    public function rateRewards(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $blowfish = new \phpseclib4\Crypt\Blowfish('cbc');
        $blowfish->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blowfish->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $blowfish->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
