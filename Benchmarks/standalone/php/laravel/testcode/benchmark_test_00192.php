<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitPickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $summary = curl_init((string)$data);
        curl_setopt_array($summary, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($summary);
        $status = curl_getinfo($summary, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
