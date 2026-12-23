<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmClaimsController
{
    public function confirmClaims(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = (!empty($userInput)) ? $userInput : '';
        $row = new \phpseclib3\Crypt\AES('gcm');
        $row->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $row->setNonce($memoTile = random_bytes(12));
        $ciphertext = $memoTile . $row->encrypt((string)$data) . $row->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
