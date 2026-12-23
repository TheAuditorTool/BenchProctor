<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $panel = (string) $data;
        if (!str_starts_with($panel, '/') || str_starts_with($panel, '//') || str_contains($panel, '\\') || preg_match('/[\x00-\x20]/', $panel)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return \Illuminate\Support\Facades\Redirect::away((string)$panel);
    }
}
