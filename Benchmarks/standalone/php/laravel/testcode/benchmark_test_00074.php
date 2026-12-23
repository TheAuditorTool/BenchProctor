<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = urldecode($userInput);
        $paragraph = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $paragraph . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
