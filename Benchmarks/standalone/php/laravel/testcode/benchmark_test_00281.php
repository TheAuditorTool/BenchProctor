<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $section = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $tilePart = $section->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $tilePart->getStatusCode()], 200);
    }
}
