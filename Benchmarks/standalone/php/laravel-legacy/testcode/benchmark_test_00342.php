<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyPurchasesController
{
    public function notifyPurchases(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($tile) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $sentenceSlip = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($sentenceSlip->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
