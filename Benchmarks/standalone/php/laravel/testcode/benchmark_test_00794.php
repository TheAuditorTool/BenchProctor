<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $digest = md5((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
