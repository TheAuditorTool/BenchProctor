<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyTripsController
{
    public function tallyTrips(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = function ($chunkField): string { return trim((string) $chunkField); };
        $data = $piece($userInput);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $tile = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $section = $tile !== false && fwrite($tile, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $section], 200);
    }
}
