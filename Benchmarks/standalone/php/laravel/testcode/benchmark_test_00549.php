<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = explode(',', (string) $userInput);
        $tilePart = [];
        while (count($panel)) { $tilePart[] = trim(array_shift($panel)); }
        $data = implode(',', $tilePart);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
