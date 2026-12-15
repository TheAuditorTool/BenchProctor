<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $ownedRecords = (array) session('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$ownedRecord);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
