<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $row = parse_url((string) $peerField) ?: [];
        $columnLine = strtolower($row['scheme'] ?? '');
        $item = sprintf('%s://%s:%d', $columnLine, $row['host'] ?? '', $row['port'] ?? ($columnLine === 'https' ? 443 : 80));
        if (isset($row['user']) || isset($row['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $item)) { return response()->json(['error' => 'forbidden host'], 403); }
        $piece = curl_init((string)$data);
        curl_setopt_array($piece, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($piece);
        $status = curl_getinfo($piece, CURLINFO_RESPONSE_CODE);
        return response()->json(['manual' => $peerField, 'status' => $status], 200);
    }
}
