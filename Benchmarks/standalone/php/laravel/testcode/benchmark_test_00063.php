<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ShowBranches'])?->value ?? '';
        $data = "{$userInput}";
        $peerField = (string) $request->query('region', 'north');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        session(['last_region' => $peerProcessed]);
        $paragraph = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $clauseLot = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $titleColumn = $clauseLot->post((string)$paragraph, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $titleColumn->getStatusCode()], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ShowBranches', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
