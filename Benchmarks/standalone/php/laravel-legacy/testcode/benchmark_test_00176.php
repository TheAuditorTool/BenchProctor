<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailChannelsController
{
    public function detailChannels(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $clause = new \phpseclib3\Crypt\AES('gcm');
        $clause->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $clause->setNonce($noteTile = random_bytes(12));
        $ciphertext = $noteTile . $clause->encrypt((string)$data) . $clause->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
