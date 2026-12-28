<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewRentalsController
{
    public function reviewRentals(Request $request)
    {
        $userInput = $request->getContent();
        $sheet = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sheet);
        $listingPiece = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $draft = str_split($listingPiece);
        shuffle($draft);
        $token = implode('', array_slice($draft, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
