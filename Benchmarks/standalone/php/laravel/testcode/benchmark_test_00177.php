<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = preg_split('/\s+/', $userInput);
        $data = implode(' ', $summary);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $outlineGroup = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $outlineGroup->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
