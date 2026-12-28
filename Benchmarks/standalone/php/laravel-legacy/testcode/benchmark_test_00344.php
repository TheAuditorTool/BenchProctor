<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchMenusController
{
    public function batchMenus(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $posting = parse_url((string) $peerField) ?: [];
        $columnRow = strtolower($posting['scheme'] ?? '');
        $block = sprintf('%s://%s:%d', $columnRow, $posting['host'] ?? '', $posting['port'] ?? ($columnRow === 'https' ? 443 : 80));
        if (isset($posting['user']) || isset($posting['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $block)) { return response()->json(['error' => 'forbidden host'], 403); }
        $content = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $content->get('v1/status')->getStatusCode();
        return response()->json(['banner' => $peerField, 'status' => $status], 200);
    }
}
