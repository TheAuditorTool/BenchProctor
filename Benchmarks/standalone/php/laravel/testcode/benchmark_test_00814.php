<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileTimesheetsController
{
    public function reconcileTimesheets(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $column = parse_url((string) $peerField) ?: [];
        $contentExtent = strtolower($column['scheme'] ?? '');
        $section = sprintf('%s://%s:%d', $contentExtent, $column['host'] ?? '', $column['port'] ?? ($contentExtent === 'https' ? 443 : 80));
        if (isset($column['user']) || isset($column['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $section)) { return response()->json(['error' => 'forbidden host'], 403); }
        $item = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $tile = curl_init((string)$item);
        curl_setopt_array($tile, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($tile);
        $status = curl_getinfo($tile, CURLINFO_RESPONSE_CODE);
        return response()->json(['manual' => $peerField, 'status' => $status], 200);
    }
}
