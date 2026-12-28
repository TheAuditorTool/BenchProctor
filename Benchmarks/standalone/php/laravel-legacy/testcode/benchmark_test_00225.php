<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowMilestonesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ShowMilestones'])?->value ?? '';
        $data = "{$userInput}";
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $processed]);
        return response($html)->header('Content-Type', 'text/html');
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ShowMilestones', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
