<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReconcilePrescriptionsController
{
    public function reconcilePrescriptions(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sheet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $slotUnit = str_shuffle(str_repeat($sheet, 4));
        $token = substr($slotUnit, 0, 32);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$userInput, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
