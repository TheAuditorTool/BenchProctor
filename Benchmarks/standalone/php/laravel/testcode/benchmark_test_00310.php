<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleReturnsController
{
    public function scheduleReturns(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $text = ['value' => $userInput];
        $data = $text['value'] ?? '';
        $fieldColumn = random_bytes(16);
        $summary = new \phpseclib4\Crypt\RC4();
        $summary->setKey(hash_hmac('sha256', $fieldColumn, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $fieldColumn . $summary->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
