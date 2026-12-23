<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $item = function ($fieldLine): string { return trim((string) $fieldLine); };
        $data = $item($userInput);
        $memo = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $piece = new \GuzzleHttp\Psr7\Request('GET', (string)$memo);
        $row = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $fieldRecord = $row->send($piece);
        return response()->json(['status' => $fieldRecord->getStatusCode()], 200);
    }
}
