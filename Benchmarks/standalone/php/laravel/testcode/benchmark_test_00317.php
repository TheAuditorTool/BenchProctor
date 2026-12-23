<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        ['value' => $data] = ['value' => $userInput];
        $hashCtx = hash_init('md4');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
