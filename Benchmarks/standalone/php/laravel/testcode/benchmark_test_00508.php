<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ScheduleDepartmentsController
{
    public function scheduleDepartments(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ScheduleDepartments'])?->value ?? '';
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('expanded', 'no');
        $quote = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_expanded' => $quote]);
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ScheduleDepartments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
