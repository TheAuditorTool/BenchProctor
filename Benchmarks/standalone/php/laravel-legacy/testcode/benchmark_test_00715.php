<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseMembershipsController
{
    public function pauseMemberships(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunkSlip = new \phpseclib3\Crypt\ChaCha20();
        $chunkSlip->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chunkSlip->setNonce($fieldItem = random_bytes(12));
        $chunkSlip->enablePoly1305();
        $ciphertext = $fieldItem . $chunkSlip->encrypt((string)$userInput) . $chunkSlip->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
