<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeTasksController
{
    public function finalizeTasks(Request $request)
    {
        $userInput = $request->getContent();
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        setcookie('__Secure-session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
