<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendRostersController
{
    public function suspendRosters(Request $request)
    {
        $userInput = $request->header('Host', '');
        $document = json_decode((string)$userInput, true);
        return response()->json(['document' => $document], 200);
    }
}
