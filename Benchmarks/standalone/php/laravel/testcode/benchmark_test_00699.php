<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ScheduleEstimatesController
{
    public function scheduleEstimates(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $document], 200);
    }
}
