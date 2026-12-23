<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchPlansController
{
    public function batchPlans()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:BatchPlans'])?->value ?? '';
        $segment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $segment['value'];
        $fieldColumn = (string)$data;
        if ($fieldColumn !== '' && in_array($fieldColumn[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $fieldColumn = "'" . $fieldColumn; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$fieldColumn, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:BatchPlans', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
