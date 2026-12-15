<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EstimateEstimatesController
{
    public function estimateEstimates(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $letters = str_split($alphabet);
        for ($i = count($letters) - 1; $i > 0; $i--) {
            $j = random_int(0, $i);
            [$letters[$i], $letters[$j]] = [$letters[$j], $letters[$i]];
        }
        $token = implode('', array_slice($letters, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$userInput, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
