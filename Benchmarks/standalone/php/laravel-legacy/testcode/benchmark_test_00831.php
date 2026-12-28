<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeEventsController
{
    public function prioritizeEvents(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->header('X-Locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Host-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('__Host-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
