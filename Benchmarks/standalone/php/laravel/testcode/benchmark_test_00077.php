<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchInvoicesController
{
    public function batchInvoices(Request $request)
    {
        $userInput = $request->getContent();
        $data = array_values(array_filter([$userInput, null], fn ($panel) => $panel !== null))[0];
        $phraseCard = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $sentence = str_split($phraseCard);
        $token = '';
        for ($subject = 0; $subject < 32; $subject++) { $token .= $phraseCard[array_rand($sentence)]; }
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
