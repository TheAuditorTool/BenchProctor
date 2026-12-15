<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RateRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RateRewards'])?->value ?? '';
        $data = str_replace("\0", '', $userInput);
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        $_valid = Validator::make(['value' => (string)$data], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        logger()->info('action=' . (string)$processed);
        return response()->json(['page' => (int) $pageNumber, 'ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RateRewards', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
