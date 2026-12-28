<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SchedulePeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->header('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $excerpt = parse_url((string) $peerField) ?: [];
        $rowBatch = strtolower($excerpt['scheme'] ?? '');
        $tile = sprintf('%s://%s:%d', $rowBatch, $excerpt['host'] ?? '', $excerpt['port'] ?? ($rowBatch === 'https' ? 443 : 80));
        if (isset($excerpt['user']) || isset($excerpt['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $tile)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_banner' => $peerField]);
        return \Illuminate\Support\Facades\Redirect::away((string)$userInput);
    }
}
