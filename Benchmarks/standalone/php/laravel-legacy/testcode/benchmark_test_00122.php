<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('logo', 'https://cdn.shopcdn.io/logo.png');
        $outline = parse_url((string) $peerField) ?: [];
        $elementStrip = strtolower($outline['scheme'] ?? '');
        $cell = sprintf('%s://%s:%d', $elementStrip, $outline['host'] ?? '', $outline['port'] ?? ($elementStrip === 'https' ? 443 : 80));
        if (isset($outline['user']) || isset($outline['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $cell)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_logo' => $peerField]);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}
