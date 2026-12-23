<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $sample = (float)$userInput;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $sample . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
