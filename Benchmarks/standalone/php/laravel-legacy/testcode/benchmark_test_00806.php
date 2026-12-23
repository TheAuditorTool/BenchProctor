<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TrackGrantsController
{
    public function trackGrants(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TrackGrants'])?->value ?? '';
        $record = function ($phraseLeaf): string { return trim((string) $phraseLeaf); };
        $data = $record($userInput);
        $peerField = (string) $request->header('X-Drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $entry = (array) session('owned_records', []);
        $summary = trim((string) $data);
        if (!ctype_digit($summary) || !array_key_exists((int) $summary, array_values($entry))) { return response()->json(['error' => 'forbidden'], 403); }
        $strip = (string) array_values($entry)[(int) $summary];
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$strip);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['drafts' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TrackGrants', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
