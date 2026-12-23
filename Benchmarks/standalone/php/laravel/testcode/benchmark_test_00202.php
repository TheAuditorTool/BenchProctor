<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('__Host-layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
