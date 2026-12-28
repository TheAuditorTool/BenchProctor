<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferTripsController
{
    public function transferTrips(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $posting) { $parts[] = trim($posting); }
        $data = implode(',', $parts);
        $titleRecord = new \phpseclib4\Crypt\AES('gcm');
        $titleRecord->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $titleRecord->setNonce($summaryPiece = random_bytes(12));
        $ciphertext = $summaryPiece . $titleRecord->encrypt((string)$data) . $titleRecord->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
