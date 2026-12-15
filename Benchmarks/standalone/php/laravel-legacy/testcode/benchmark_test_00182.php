<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        setcookie('__Host-session', (string)$userInput, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
