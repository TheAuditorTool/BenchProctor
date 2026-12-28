<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SettleSubscriptionsController
{
    public function settleSubscriptions(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SettleSubscriptions'])?->value ?? '';
        $notice = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $notice['value'];
        $peerField = (string) $request->query('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        session(['last_tag' => $peerListing !== false]);
        $ledger = new \GuzzleHttp\Client(['verify' => true, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SettleSubscriptions', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
