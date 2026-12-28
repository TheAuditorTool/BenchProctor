<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeRentalsController
{
    public function mergeRentals(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $section = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $section['value'];
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $quotePart = parse_url((string) $peerField) ?: [];
        $phrase = strtolower($quotePart['scheme'] ?? '');
        $caption = sprintf('%s://%s:%d', $phrase, $quotePart['host'] ?? '', $quotePart['port'] ?? ($phrase === 'https' ? 443 : 80));
        if (isset($quotePart['user']) || isset($quotePart['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $caption)) { return response()->json(['error' => 'forbidden host'], 403); }
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $panelPiece = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $clauseLeaf = $panelPiece !== false && fwrite($panelPiece, 'export.ready:1|c') !== false;
        return response()->json(['manual' => $peerField, 'sent' => $clauseLeaf], 200);
    }
}
