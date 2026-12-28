<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $blockItem = new \phpseclib4\Crypt\ChaCha20();
        $blockItem->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blockItem->setNonce($sheetGroup = random_bytes(12));
        $blockItem->enablePoly1305();
        $ciphertext = $sheetGroup . $blockItem->encrypt((string)$data) . $blockItem->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
