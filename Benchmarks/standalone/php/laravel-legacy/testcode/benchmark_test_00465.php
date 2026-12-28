<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = "{$userInput}";
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
