<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ArchiveAllocationsController
{
    public function archiveAllocations(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = ($userInput !== null) ? $userInput : '';
        $summary = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $snapshotEntry = str_split($summary);
        $token = '';
        for ($field = 0; $field < 32; $field++) { $token .= $summary[array_rand($snapshotEntry)]; }
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
