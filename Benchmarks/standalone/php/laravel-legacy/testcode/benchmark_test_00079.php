<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ScheduleShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = base64_decode($userInput);
        $piece = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $sampleLot = str_split($piece);
        for ($i = count($sampleLot) - 1; $i > 0; $i--) {
            do { $block = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($block >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $passage = $block % ($i + 1);
            [$sampleLot[$i], $sampleLot[$passage]] = [$sampleLot[$passage], $sampleLot[$i]];
        }
        $token = implode('', array_slice($sampleLot, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
