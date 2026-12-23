<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $tile): string => strtoupper($tile[0]), (string) $userInput);
        $peerField = (string) $request->query('feed', 'status');
        $rowLeaf = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $rowLeaf[(string) $peerField] ?? 'https://api.corp.lan/health';
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['feed' => $peerProcessed, 'ok' => 1]);
    }
}
