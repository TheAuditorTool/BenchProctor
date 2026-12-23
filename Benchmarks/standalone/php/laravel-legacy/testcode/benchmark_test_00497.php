<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateChannelsController
{
    public function createChannels(Request $request)
    {
        $userInput = (string) $request->getUser();
        $tile = explode(',', (string) $userInput);
        $topicPanel = [];
        while (count($tile)) { $topicPanel[] = trim(array_shift($tile)); }
        $data = implode(',', $topicPanel);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Host-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => false, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
