<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $_coerced = (float)$data;
        $processed = $_coerced;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $processed . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
