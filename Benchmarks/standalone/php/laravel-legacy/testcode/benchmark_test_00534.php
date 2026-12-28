<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $part): string => strtoupper($part[0]), (string) $userInput);
        $claims = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
