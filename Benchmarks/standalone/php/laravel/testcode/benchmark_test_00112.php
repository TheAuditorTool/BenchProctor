<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RankPeriodsController
{
    public function rankPeriods(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $element = random_bytes(16);
        $tilePanel = hash_pbkdf2('sha256', (string)$data, $element, 1000);
        $stored = bin2hex($element) . ':' . $tilePanel;
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
