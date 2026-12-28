<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignBidsController
{
    public function assignBids(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = explode(',', (string) $userInput);
        $sentenceGroup = [];
        while (count($segment)) { $sentenceGroup[] = trim(array_shift($segment)); }
        $data = implode(',', $sentenceGroup);
        $summary = random_bytes(12);
        $contentExtent = '';
        $fragmentRecord = openssl_encrypt((string)$data, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $summary, $contentExtent);
        $ciphertext = base64_encode($summary . $contentExtent . $fragmentRecord);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
