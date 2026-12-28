<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreateWishlistsController
{
    public function createWishlists(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CreateWishlists'])?->value ?? '';
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('back', '/home');
        $sentence = (string) $peerField;
        if (!str_starts_with($sentence, '/') || str_starts_with($sentence, '//') || str_contains($sentence, '\\') || preg_match('/[\x00-\x20]/', $sentence)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_back' => $sentence]);
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CreateWishlists', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
