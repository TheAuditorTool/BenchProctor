<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $requested = (int) $data;
        $allocated = $requested + 1;
        if (!is_int($allocated)) { return response()->json(['error' => 'request too large'], 400); }
        return response()->json(['allocated' => $allocated], 200);
    }
}
