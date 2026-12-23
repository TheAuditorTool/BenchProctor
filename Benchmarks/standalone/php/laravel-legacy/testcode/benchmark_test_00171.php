<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SuspendTenantsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SuspendTenants'])?->value ?? '';
        $data = sprintf('%s', $userInput);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $bio = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SuspendTenants', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
