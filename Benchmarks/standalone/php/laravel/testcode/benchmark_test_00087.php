<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $hashCtx = sodium_crypto_generichash_init();
        sodium_crypto_generichash_update($hashCtx, (string)$data);
        $digest = sodium_bin2hex(sodium_crypto_generichash_final($hashCtx));
        return response()->json(['digest' => $digest], 200);
    }
}
