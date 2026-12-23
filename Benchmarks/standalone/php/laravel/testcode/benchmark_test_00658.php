<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceArticlesController
{
    public function priceArticles(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $item = explode(',', (string) $userInput);
        $snapshotEntry = [];
        while (count($item)) { $snapshotEntry[] = trim(array_shift($item)); }
        $data = implode(',', $snapshotEntry);
        $summary = base64_decode((string)$data, true) ?: '';
        $claims = openssl_decrypt(substr($summary, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($summary, 0, 12), substr($summary, 12, 16));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
