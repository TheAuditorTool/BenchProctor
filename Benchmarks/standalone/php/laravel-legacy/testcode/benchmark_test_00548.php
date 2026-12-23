<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sheetPage = explode(',', $userInput);
        $data = implode(' ', $sheetPage);
        $peerField = (string) $request->query('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $peerUrlParts = parse_url((string) $peerField) ?: [];
        $peerScheme = strtolower($peerUrlParts['scheme'] ?? '');
        $peerOrigin = sprintf('%s://%s:%d', $peerScheme, $peerUrlParts['host'] ?? '', $peerUrlParts['port'] ?? ($peerScheme === 'https' ? 443 : 80));
        if (isset($peerUrlParts['user']) || isset($peerUrlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $peerOrigin)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        $passage = (string) $data;
        if (!str_starts_with($passage, '/') || str_starts_with($passage, '//') || str_contains($passage, '\\') || preg_match('/[\x00-\x20]/', $passage)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$passage);
        return $response;
    }
}
