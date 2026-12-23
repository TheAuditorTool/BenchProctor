<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewDepartments'])?->value ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $excerpt = parse_url((string) $peerField) ?: [];
        $elementPanel = strtolower($excerpt['scheme'] ?? '');
        $strip = sprintf('%s://%s:%d', $elementPanel, $excerpt['host'] ?? '', $excerpt['port'] ?? ($elementPanel === 'https' ? 443 : 80));
        if (isset($excerpt['user']) || isset($excerpt['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $strip)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        return response('', 302)->header('Location', (string)$data);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewDepartments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
