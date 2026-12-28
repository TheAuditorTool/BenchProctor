<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SummarizePatientsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SummarizePatients'])?->value ?? '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $pieceStack): string => strtoupper($pieceStack[0]), (string) $userInput);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SummarizePatients', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
