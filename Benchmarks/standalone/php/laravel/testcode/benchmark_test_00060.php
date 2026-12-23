<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveSubscriptionsController
{
    public function approveSubscriptions(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $summary = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($summary) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $stripPage = new \phpseclib4\Crypt\Blowfish('cbc');
        $stripPage->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $stripPage->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $stripPage->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
