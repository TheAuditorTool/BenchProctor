<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileCouponsController
{
    public function reconcileCoupons(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
