<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmPortfoliosController
{
    public function confirmPortfolios(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $posting = [];
        foreach (explode(',', (string) $userInput) as $listingRecord) { $posting[] = trim($listingRecord); }
        $data = implode(',', $posting);
        $peerField = (string) $request->header('X-Region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $content = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $fieldLot = $content[(string) $data] ?? 'https://api.corp.lan/health';
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$fieldLot, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return response()->json(['region' => $peerProcessed, 'ok' => 1]);
    }
}
