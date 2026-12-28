<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SplitToursController
{
    public function splitTours(Request $request)
    {
        $userInput = $request->getContent();
        $sheet = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sheet);
        $paragraphTile = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $remark = str_split($paragraphTile);
        $row = new \Random\Randomizer(new \Random\Engine\Secure());
        $remark = $row->shuffleArray($remark);
        $token = implode('', array_slice($remark, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
