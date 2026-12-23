<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockPositionsController
{
    public function unlockPositions(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = sprintf('%s', $userInput);
        $fragment = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $fragment . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
