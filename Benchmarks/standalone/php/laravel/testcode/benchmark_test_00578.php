<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanMembershipsController
{
    public function planMemberships(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $strip = function ($stripUnit): string { return trim((string) $stripUnit); };
        $data = $strip($userInput);
        $peerField = (string) $request->query('banner', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
