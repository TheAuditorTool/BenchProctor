<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $sentence = explode(',', (string) $userInput);
        $segmentStrip = [];
        while (count($sentence)) { $segmentStrip[] = trim(array_shift($sentence)); }
        $data = implode(',', $segmentStrip);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Host-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
