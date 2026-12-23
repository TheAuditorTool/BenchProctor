<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class EstimateReceiptsController
{
    public function estimateReceipts(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        preg_match('/\A(.*)\z/s', (string) $userInput, $column);
        $data = $column[1];
        $peerField = (string) $request->query('backup_code', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            DB::statement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $slotSheet = random_bytes(16);
        $section = hash_pbkdf2('sha256', (string)$data, $slotSheet, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($slotSheet), $section);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
