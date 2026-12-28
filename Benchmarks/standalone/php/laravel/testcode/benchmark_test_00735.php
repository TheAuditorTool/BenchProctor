<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelCategoriesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelCategories'])?->value ?? '';
        $notice = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $notice['value'];
        $sheetField = (string) $data;
        if (!str_starts_with($sheetField, '/') || str_starts_with($sheetField, '//') || str_contains($sheetField, '\\') || preg_match('/[\x00-\x20]/', $sheetField)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$sheetField);
        return $response;
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelCategories', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
