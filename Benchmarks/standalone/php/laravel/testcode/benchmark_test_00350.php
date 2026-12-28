<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockSegmentsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:LockSegments'])?->value ?? '';
        $data = substr((string) $userInput, 0, 1048576);
        $summary = new \phpseclib4\Crypt\Blowfish('cbc');
        $summary->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $summary->setIV($subjectExtent = random_bytes(8));
        $ciphertext = $subjectExtent . $summary->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:LockSegments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
