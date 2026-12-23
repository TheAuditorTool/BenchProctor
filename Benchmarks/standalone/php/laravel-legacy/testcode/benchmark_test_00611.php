<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivateProductsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateProducts'])?->value ?? '';
        $clause = " \t";
        $data = implode("\n", array_map(function (string $noticeCard) use ($clause): string { return rtrim($noticeCard, $clause); }, explode("\n", (string) $userInput)));
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateProducts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
