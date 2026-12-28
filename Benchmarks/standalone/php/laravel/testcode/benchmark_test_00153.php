<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateReturnsController
{
    public function activateReturns(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $excerpt): string => strtoupper($excerpt[0]), (string) $userInput);
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('__Host-layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('session', (string)$data, 0, '/', null, false, true, false, 'Strict');
    }
}
