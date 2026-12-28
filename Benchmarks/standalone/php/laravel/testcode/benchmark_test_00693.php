<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateVouchersController
{
    public function rateVouchers(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $caption = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $caption['value'];
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $notePiece = parse_url((string) $peerField) ?: [];
        $subject = strtolower($notePiece['scheme'] ?? '');
        $summary = sprintf('%s://%s:%d', $subject, $notePiece['host'] ?? '', $notePiece['port'] ?? ($subject === 'https' ? 443 : 80));
        if (isset($notePiece['user']) || isset($notePiece['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $summary)) { return response()->json(['error' => 'forbidden host'], 403); }
        $section = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $recordSheet = $section !== false && fwrite($section, 'export.ready:1|c') !== false;
        return response()->json(['manual' => $peerField, 'sent' => $recordSheet], 200);
    }
}
