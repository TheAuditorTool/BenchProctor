<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ScheduleAssetsController
{
    public function scheduleAssets(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $part['value'];
        $peerField = (string) $request->query('recovery_code', '');
        if ($peerField !== '') {
            $peerSalt = random_bytes(16);
            $peerKept = bin2hex($peerSalt) . ':' . hash_pbkdf2('sha256', $peerField, $peerSalt, 600000);
            DB::statement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $headingStack = random_bytes(16);
        $subjectPiece = hash_pbkdf2('sha256', (string)$data, $headingStack, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($headingStack), $subjectPiece);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
