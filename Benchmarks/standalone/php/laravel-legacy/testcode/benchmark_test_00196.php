<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApproveSubscriptionsController
{
    public function approveSubscriptions(Request $request)
    {
        $userInput = $request->getContent();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $passage): string => strtoupper($passage[0]), (string) $userInput);
        $chunkStrip = random_bytes(16);
        $token = bin2hex($chunkStrip);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
