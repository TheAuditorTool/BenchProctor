<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendVenuesController
{
    public function suspendVenues(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $column): string => strtoupper($column[0]), (string) $userInput);
        $peerField = (string) $request->query('feed', 'status');
        $sheetPanel = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $sheetPanel[(string) $peerField] ?? 'https://api.corp.lan/health';
        $row = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $item = $row[(string) $data] ?? 'https://api.corp.lan/health';
        file_get_contents((string)$item, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['feed' => $peerProcessed, 'ok' => 1]);
    }
}
