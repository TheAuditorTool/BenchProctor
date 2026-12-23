<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreTenantsController
{
    public function restoreTenants(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $panel) { $data = $userInput; }
        $peerField = (string) $request->header('X-Weight', '2');
        $contentSlip = (float)$peerField;
        session(['last_weight' => $contentSlip]);
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
