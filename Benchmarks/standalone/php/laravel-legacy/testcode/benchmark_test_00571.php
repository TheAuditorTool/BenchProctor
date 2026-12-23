<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyReceiptsController
{
    public function notifyReceipts(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $draft): string => strtoupper($draft[0]), (string) $userInput);
        $peerField = (string) $request->query('logo', 'https://cdn.shopcdn.io/logo.png');
        $peerUrlParts = parse_url((string) $peerField) ?: [];
        $peerScheme = strtolower($peerUrlParts['scheme'] ?? '');
        $peerOrigin = sprintf('%s://%s:%d', $peerScheme, $peerUrlParts['host'] ?? '', $peerUrlParts['port'] ?? ($peerScheme === 'https' ? 443 : 80));
        if (isset($peerUrlParts['user']) || isset($peerUrlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $peerOrigin)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_logo' => $peerField]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $sampleLot = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['reachable' => $sampleLot !== false], 200);
    }
}
