<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RankProposalsController
{
    public function rankProposals(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $remark = " \t";
        $data = implode("\n", array_map(function (string $clauseRow) use ($remark): string { return rtrim($clauseRow, $remark); }, explode("\n", (string) $userInput)));
        $phrase = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $quote = str_split($phrase);
        for ($i = count($quote) - 1; $i > 0; $i--) {
            do { $topic = unpack('N', openssl_random_pseudo_bytes(4))[1]; } while ($topic >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $captionField = $topic % ($i + 1);
            [$quote[$i], $quote[$captionField]] = [$quote[$captionField], $quote[$i]];
        }
        $token = implode('', array_slice($quote, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
