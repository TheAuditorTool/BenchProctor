<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($summary) => $summary !== null))[0];
        $tileStrip = new \phpseclib4\Crypt\AES('gcm');
        $tileStrip->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $tileStrip->setNonce($segment = random_bytes(12));
        $ciphertext = $segment . $tileStrip->encrypt((string)$data) . $tileStrip->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
