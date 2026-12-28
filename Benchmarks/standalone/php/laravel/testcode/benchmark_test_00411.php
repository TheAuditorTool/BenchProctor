<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $topic = function ($postingRecord): string { return trim((string) $postingRecord); };
        $data = $topic($userInput);
        $hashCtx = sodium_crypto_generichash_init();
        sodium_crypto_generichash_update($hashCtx, (string)$data);
        $digest = sodium_bin2hex(sodium_crypto_generichash_final($hashCtx));
        return response()->json(['digest' => $digest], 200);
    }
}
