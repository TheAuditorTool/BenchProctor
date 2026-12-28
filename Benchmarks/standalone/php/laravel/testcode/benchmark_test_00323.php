<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizePayoutsController
{
    public function summarizePayouts(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $subjectExtent = new \phpseclib4\Crypt\AES('gcm');
        $subjectExtent->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $subjectExtent->setNonce($passageStrip = random_bytes(12));
        $ciphertext = $passageStrip . $subjectExtent->encrypt((string)$data) . $subjectExtent->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
