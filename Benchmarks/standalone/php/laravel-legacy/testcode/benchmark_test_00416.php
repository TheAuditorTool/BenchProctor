<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateWarrantiesController
{
    public function duplicateWarranties(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $hashCtx = sodium_crypto_generichash_init();
        sodium_crypto_generichash_update($hashCtx, (string)$data);
        $digest = sodium_bin2hex(sodium_crypto_generichash_final($hashCtx));
        return response()->json(['digest' => $digest], 200);
    }
}
