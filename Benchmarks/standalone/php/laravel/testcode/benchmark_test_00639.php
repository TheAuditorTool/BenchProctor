<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $heading = function ($snapshotLot): string { return trim((string) $snapshotLot); };
        $data = $heading($userInput);
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
