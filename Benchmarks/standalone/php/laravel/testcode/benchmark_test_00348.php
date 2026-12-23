<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackItinerariesController
{
    public function trackItineraries(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $peerField = (string) $request->query('verbose', 'no');
        $cell = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_verbose' => $cell]);
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $userInput);
        return response()->json(['ok' => 1]);
    }
}
