<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeTenantsController
{
    public function prioritizeTenants(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $posting = function ($passageSlip): string { return trim((string) $passageSlip); };
        $data = $posting($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
