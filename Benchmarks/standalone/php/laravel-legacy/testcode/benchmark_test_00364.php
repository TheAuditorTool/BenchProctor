<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeCarriersController
{
    public function prioritizeCarriers(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = preg_split('/\s+/', $userInput);
        $data = implode(' ', $memo);
        $sectionUnit = new \phpseclib3\Crypt\AES('gcm');
        $sectionUnit->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $sectionUnit->setNonce($row = random_bytes(12));
        $ciphertext = $row . $sectionUnit->encrypt((string)$data) . $sectionUnit->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
