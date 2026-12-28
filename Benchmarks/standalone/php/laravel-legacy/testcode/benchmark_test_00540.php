<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $columnLot): string => strtoupper($columnLot[0]), (string) $userInput);
        $sectionSheet = base64_decode((string)$data, true) ?: '';
        $claims = openssl_decrypt(substr($sectionSheet, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($sectionSheet, 0, 12), substr($sectionSheet, 12, 16));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
