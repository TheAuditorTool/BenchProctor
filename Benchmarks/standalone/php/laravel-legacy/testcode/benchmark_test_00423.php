<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinPositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        $elementPart = '/var/app/data/' . basename($userInput);
        file_put_contents((string)$elementPart, 'data');
        return response()->json(['theme' => is_file($peerCheckedPath), 'ok' => 1]);
    }
}
