<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = preg_split('/\s+/', $userInput);
        $data = implode(' ', $detail);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $peerUrlParts = parse_url((string) $peerField) ?: [];
        $peerScheme = strtolower($peerUrlParts['scheme'] ?? '');
        $peerOrigin = sprintf('%s://%s:%d', $peerScheme, $peerUrlParts['host'] ?? '', $peerUrlParts['port'] ?? ($peerScheme === 'https' ? 443 : 80));
        if (isset($peerUrlParts['user']) || isset($peerUrlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $peerOrigin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $rowItem = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $quote = $rowItem->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['banner' => $peerField, 'delivered' => $quote->getStatusCode()], 200);
    }
}
