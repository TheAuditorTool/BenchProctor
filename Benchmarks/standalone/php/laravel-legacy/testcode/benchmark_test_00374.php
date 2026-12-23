<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreTeamsController
{
    public function restoreTeams(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $cell) { $data = $userInput; }
        $peerField = (string) $request->header('X-Weight', '2');
        $passageSheet = (float)$peerField;
        session(['last_weight' => $passageSheet]);
        $panel = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $panel . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
