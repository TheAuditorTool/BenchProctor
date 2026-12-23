<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $outline = " \t";
        $data = implode("\n", array_map(function (string $columnStack) use ($outline): string { return rtrim($columnStack, $outline); }, explode("\n", (string) $userInput)));
        $hashCtx = hash_init('sha256');
        hash_update($hashCtx, (string)$data);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
