<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockLeasesController
{
    public function unlockLeases(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $fragment);
        $data = $fragment[1];
        $peerField = (string) $request->header('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $peerUrlParts = parse_url((string) $peerField) ?: [];
        $peerScheme = strtolower($peerUrlParts['scheme'] ?? '');
        $peerOrigin = sprintf('%s://%s:%d', $peerScheme, $peerUrlParts['host'] ?? '', $peerUrlParts['port'] ?? ($peerScheme === 'https' ? 443 : 80));
        if (isset($peerUrlParts['user']) || isset($peerUrlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $peerOrigin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $paragraphStack = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $draft = $paragraphStack !== false && fwrite($paragraphStack, 'export.ready:1|c') !== false;
        return response()->json(['banner' => $peerField, 'sent' => $draft], 200);
    }
}
