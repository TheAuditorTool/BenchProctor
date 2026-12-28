<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignParcelsController
{
    public function assignParcels(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $piece = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $sampleRow = str_split($piece);
        for ($i = count($sampleRow) - 1; $i > 0; $i--) {
            do { $block = unpack('N', openssl_random_pseudo_bytes(4))[1]; } while ($block >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $summary = $block % ($i + 1);
            [$sampleRow[$i], $sampleRow[$summary]] = [$sampleRow[$summary], $sampleRow[$i]];
        }
        $token = implode('', array_slice($sampleRow, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
