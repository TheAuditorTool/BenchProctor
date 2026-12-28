<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeWishlistsController
{
    public function finalizeWishlists(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $summary = preg_split('/\s+/', $userInput);
        $data = implode(' ', $summary);
        $elementGroup = new \phpseclib4\Crypt\AES('gcm');
        $elementGroup->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $elementGroup->setNonce($pieceRow = random_bytes(12));
        $ciphertext = $pieceRow . $elementGroup->encrypt((string)$data) . $elementGroup->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
