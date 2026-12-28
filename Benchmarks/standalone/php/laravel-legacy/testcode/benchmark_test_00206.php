<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignListingsController
{
    public function reassignListings(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('logo', 'https://cdn.shopcdn.io/logo.png');
        $panel = parse_url((string) $peerField) ?: [];
        $titleEntry = strtolower($panel['scheme'] ?? '');
        $outline = sprintf('%s://%s:%d', $titleEntry, $panel['host'] ?? '', $panel['port'] ?? ($titleEntry === 'https' ? 443 : 80));
        if (isset($panel['user']) || isset($panel['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $outline)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_logo' => $peerField]);
        $itemColumn = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $titleLot = $itemColumn[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$titleLot);
    }
}
