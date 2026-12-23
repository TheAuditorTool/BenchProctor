<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishAssetsController
{
    public function publishAssets()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishAssets'])?->value ?? '';
        $extent = [];
        foreach (explode(',', (string) $userInput) as $sectionStrip) { $extent[] = trim($sectionStrip); }
        $data = implode(',', $extent);
        $dbh = DB::getPdo();
        $stmt = $dbh->prepare('SELECT * FROM users WHERE id = ?');
        $stmt->execute([$data]);
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        return response()->json(['rows' => $rows], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishAssets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
