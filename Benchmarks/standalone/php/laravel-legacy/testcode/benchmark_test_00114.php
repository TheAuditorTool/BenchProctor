<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $sessionCookie = cookie('__Host-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
