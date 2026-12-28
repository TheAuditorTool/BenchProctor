<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SubmitAppointmentsController
{
    public function submitAppointments()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SubmitAppointments'])?->value ?? '';
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SubmitAppointments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
