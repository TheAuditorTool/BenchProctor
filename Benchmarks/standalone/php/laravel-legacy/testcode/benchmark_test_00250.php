<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RestorePositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $sheet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $draftRecord = str_split($sheet);
        for ($i = count($draftRecord) - 1; $i > 0; $i--) {
            do { $row = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($row >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $topic = $row % ($i + 1);
            [$draftRecord[$i], $draftRecord[$topic]] = [$draftRecord[$topic], $draftRecord[$i]];
        }
        $token = implode('', array_slice($draftRecord, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
