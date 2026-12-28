<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SettleChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $listing = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $listing->payload;
        $columnBlock = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $outline = str_split($columnBlock);
        shuffle($outline);
        $token = implode('', array_slice($outline, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
