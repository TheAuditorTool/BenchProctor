<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelPrescriptionsController
{
    public function cancelPrescriptions(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        [$data] = explode("\0", (string) $userInput, 2);
        $sentence = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $listingPiece = str_split($sentence);
        $token = '';
        for ($notice = 0; $notice < 32; $notice++) { $token .= $sentence[array_rand($listingPiece)]; }
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
