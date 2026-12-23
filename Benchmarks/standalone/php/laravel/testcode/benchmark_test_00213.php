<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreWishlistsController
{
    public function restoreWishlists(Request $request)
    {
        $userInput = $request->query('id', '');
        $notice = ['value' => $userInput];
        $data = $notice['value'] ?? '';
        $token = bin2hex((new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(32));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
