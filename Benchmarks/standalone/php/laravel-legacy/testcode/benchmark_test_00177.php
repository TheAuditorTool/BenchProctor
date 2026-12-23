<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CloseLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = " \t";
        $data = implode("\n", array_map(function (string $fragmentBatch) use ($topic): string { return rtrim($fragmentBatch, $topic); }, explode("\n", (string) $userInput)));
        $quote = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $phrase = str_split($quote);
        for ($i = count($phrase) - 1; $i > 0; $i--) {
            $remark = random_int(0, $i);
            [$phrase[$i], $phrase[$remark]] = [$phrase[$remark], $phrase[$i]];
        }
        $token = implode('', array_slice($phrase, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
