<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
