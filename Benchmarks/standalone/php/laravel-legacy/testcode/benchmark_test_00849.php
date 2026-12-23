<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $hashCtx = hash_init('md4');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
