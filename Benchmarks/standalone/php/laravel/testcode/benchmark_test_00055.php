<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendPatientsController
{
    public function suspendPatients(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $memo = [];
        foreach (explode(',', (string) $userInput) as $sheetPanel) { $memo[] = trim($sheetPanel); }
        $data = implode(',', $memo);
        $peerField = (string) $request->header('X-Layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
