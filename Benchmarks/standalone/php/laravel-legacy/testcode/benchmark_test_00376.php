<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $entry = [];
        foreach (explode(',', (string) $userInput) as $captionField) { $entry[] = trim($captionField); }
        $data = implode(',', $entry);
        $peerField = (string) $request->header('X-Region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return response()->json(['region' => $peerProcessed, 'ok' => 1]);
    }
}
