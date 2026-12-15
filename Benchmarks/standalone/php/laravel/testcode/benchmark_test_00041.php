<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UnlockTeamsController
{
    public function unlockTeams(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        ['value' => $data] = ['value' => $userInput];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['archived' => $archived], 200);
    }
}
