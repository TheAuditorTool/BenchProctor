<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockContactsController
{
    public function unlockContacts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $posting = preg_split('/\s+/', $userInput);
        $data = implode(' ', $posting);
        $passagePiece = new \phpseclib4\Crypt\Blowfish('cbc');
        $passagePiece->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $passagePiece->setIV($caption = random_bytes(8));
        $ciphertext = $caption . $passagePiece->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
