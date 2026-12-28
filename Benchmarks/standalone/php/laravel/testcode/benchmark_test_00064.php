<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewDeliveriesController
{
    public function reviewDeliveries()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewDeliveries'])?->value ?? '';
        $subject = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($subject) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $account = \App\Models\User::find((int)$data);
        if ($account !== null) {
            $email = $account->getAttributeValue('email');
        } else { return response()->json(['error' => 'not found'], 404); }
        return response()->json(['email' => $email], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewDeliveries', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
