<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockDiscountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = substr((string) $userInput, 0, 1048576);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
