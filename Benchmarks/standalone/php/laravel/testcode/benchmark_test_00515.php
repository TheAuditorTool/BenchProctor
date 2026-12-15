<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ResumeWishlistsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ResumeWishlists'])?->value ?? '';
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $removed = DB::delete('DELETE FROM documents WHERE id = ? AND owner = ?', [(int)$data, (string) session('user', '')]);
        return response()->json(['removed' => $removed], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ResumeWishlists', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
