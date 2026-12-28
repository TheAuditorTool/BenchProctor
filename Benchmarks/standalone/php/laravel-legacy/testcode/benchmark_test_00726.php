<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlanForecastsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PlanForecasts'])?->value ?? '';
        $data = ($userInput !== null) ? $userInput : '';
        $entryPanel = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $textGroup = $entryPanel[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$textGroup, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PlanForecasts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
