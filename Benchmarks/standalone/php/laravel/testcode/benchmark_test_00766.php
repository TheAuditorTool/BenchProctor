<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PriceSeasonsController
{
    public function priceSeasons(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = " \t";
        $data = implode("\n", array_map(function (string $partLine) use ($memo): string { return rtrim($partLine, $memo); }, explode("\n", (string) $userInput)));
        $remark = new \Random\Randomizer(new \Random\Engine\Secure());
        $token = bin2hex($remark->getBytes(16));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
