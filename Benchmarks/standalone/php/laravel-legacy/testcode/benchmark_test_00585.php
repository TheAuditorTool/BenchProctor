<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApproveDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ApproveDepartments'])?->value ?? '';
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('region', 'north');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/regions?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        session(['last_region' => $peerListing !== false]);
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return response()->json(['verified' => $verdict !== false], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ApproveDepartments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
