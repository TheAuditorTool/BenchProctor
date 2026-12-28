<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergePromotionsController
{
    public function mergePromotions(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->header('X-Locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Host-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('session', (string)$data, 0, '/', null, false, true, false, 'Strict');
    }
}
