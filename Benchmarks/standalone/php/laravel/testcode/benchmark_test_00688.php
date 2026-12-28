<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignBookingsController
{
    public function reassignBookings(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->header('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $notice = parse_url((string) $peerField) ?: [];
        $columnSheet = strtolower($notice['scheme'] ?? '');
        $topicStack = sprintf('%s://%s:%d', $columnSheet, $notice['host'] ?? '', $notice['port'] ?? ($columnSheet === 'https' ? 443 : 80));
        if (isset($notice['user']) || isset($notice['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $topicStack)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_banner' => $peerField]);
        $summarySlip = (string) $userInput;
        if (!str_starts_with($summarySlip, '/') || str_starts_with($summarySlip, '//') || str_contains($summarySlip, '\\') || preg_match('/[\x00-\x20]/', $summarySlip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return \Illuminate\Support\Facades\Redirect::away((string)$summarySlip);
    }
}
