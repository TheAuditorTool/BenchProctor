<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishVisitsController
{
    public function publishVisits(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $userInput . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
