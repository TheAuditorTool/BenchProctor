<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleAssetsController
{
    public function rescheduleAssets(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $content = parse_url((string) $peerField) ?: [];
        $stripLine = strtolower($content['scheme'] ?? '');
        $entry = sprintf('%s://%s:%d', $stripLine, $content['host'] ?? '', $content['port'] ?? ($stripLine === 'https' ? 443 : 80));
        if (isset($content['user']) || isset($content['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $entry)) { return response()->json(['error' => 'forbidden host'], 403); }
        $posting = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $block = new \GuzzleHttp\Client(['base_uri' => (string)$posting, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $block->get('v1/status')->getStatusCode();
        return response()->json(['banner' => $peerField, 'status' => $status], 200);
    }
}
