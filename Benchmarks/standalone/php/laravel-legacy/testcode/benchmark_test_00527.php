<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignProductsController
{
    public function assignProducts(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $letters = str_split($alphabet);
        $token = '';
        for ($i = 0; $i < 32; $i++) { $token .= $alphabet[array_rand($letters)]; }
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
