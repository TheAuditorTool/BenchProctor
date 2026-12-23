<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tile = [];
        foreach (explode(',', (string) $userInput) as $tilePage) { $tile[] = trim($tilePage); }
        $data = implode(',', $tile);
        setcookie('__Secure-session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
