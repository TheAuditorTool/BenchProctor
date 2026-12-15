<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveSeasonsController
{
    public function reserveSeasons(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$userInput));
        return response()->json(['digest' => $digest], 200);
    }
}
