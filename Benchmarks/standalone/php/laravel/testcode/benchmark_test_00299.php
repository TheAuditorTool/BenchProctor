<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PauseWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $memo = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $memo->payload;
        $titleColumn = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $strip = str_split($titleColumn);
        for ($remark = count($strip) - 1; $remark > 0; $remark--) {
            do { $phrase = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($phrase >= intdiv(0xFFFFFFFF, $remark + 1) * ($remark + 1));
            $pieceLeaf = $phrase % ($remark + 1);
            [$strip[$remark], $strip[$pieceLeaf]] = [$strip[$pieceLeaf], $strip[$remark]];
        }
        $token = implode('', array_slice($strip, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
