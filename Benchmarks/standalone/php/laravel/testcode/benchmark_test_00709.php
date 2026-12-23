<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishAllocationsController
{
    public function publishAllocations(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$userInput, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
