<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendBidsController
{
    public function extendBids(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        setcookie('__Host-session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
