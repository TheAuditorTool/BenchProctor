<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseReturnsController
{
    public function pauseReturns(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $outline = " \t";
        $data = implode("\n", array_map(function (string $textPanel) use ($outline): string { return rtrim($textPanel, $outline); }, explode("\n", (string) $userInput)));
        $hashCtx = hash_init('md4');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
