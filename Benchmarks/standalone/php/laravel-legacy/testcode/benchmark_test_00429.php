<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        file_put_contents('/var/uploads/' . $userInput, 'data');
        return response()->json(['theme' => is_file($peerCheckedPath), 'ok' => 1]);
    }
}
