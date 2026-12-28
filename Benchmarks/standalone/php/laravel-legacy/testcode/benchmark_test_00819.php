<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyTimesheetsController
{
    public function notifyTimesheets(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $draft = ['value' => $userInput];
        $data = $draft['value'] ?? '';
        $noticeLine = new \phpseclib3\Crypt\AES('gcm');
        $noticeLine->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $noticeLine->setNonce($remarkCard = random_bytes(12));
        $ciphertext = $remarkCard . $noticeLine->encrypt((string)$data) . $noticeLine->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
