<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowVouchersController
{
    public function showVouchers(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Next', '/orders');
        $heading = (string) $peerField;
        if (!str_starts_with($heading, '/') || str_starts_with($heading, '//') || str_contains($heading, '\\') || preg_match('/[\x00-\x20]/', $heading)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_next' => $heading]);
        return response('', 302)->header('Location', (string)$data);
    }
}
