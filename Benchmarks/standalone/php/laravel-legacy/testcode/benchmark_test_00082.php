<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyRostersController
{
    public function notifyRosters(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $result = eval('return ' . (string)$userInput . ';');
        return response()->json(['result' => $result], 200);
    }
}
