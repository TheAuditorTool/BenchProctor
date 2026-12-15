<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignSubscriptionsController
{
    public function assignSubscriptions(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
