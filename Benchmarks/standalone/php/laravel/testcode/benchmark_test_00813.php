<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SplitFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($phrase) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $textRow = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $memo = str_split($textRow);
        for ($row = count($memo) - 1; $row > 0; $row--) {
            $draft = random_int(0, $row);
            [$memo[$row], $memo[$draft]] = [$memo[$draft], $memo[$row]];
        }
        $token = implode('', array_slice($memo, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
