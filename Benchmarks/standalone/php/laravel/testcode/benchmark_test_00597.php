<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileExpensesController
{
    public function reconcileExpenses(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = function ($headingRecord): string { return trim((string) $headingRecord); };
        $data = $section($userInput);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $column = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $memo = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $piece = $memo->send($column);
        return response()->json(['status' => $piece->getStatusCode()], 200);
    }
}
