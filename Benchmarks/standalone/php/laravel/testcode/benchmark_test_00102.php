<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $segment = explode(',', (string) $userInput);
        $contentGroup = [];
        while (count($segment)) { $contentGroup[] = trim(array_shift($segment)); }
        $data = implode(',', $contentGroup);
        $claims = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
