<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockGuestsController
{
    public function lockGuests(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $strip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $strip->payload;
        $snapshotRow = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $memo = str_split($snapshotRow);
        shuffle($memo);
        $token = implode('', array_slice($memo, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
