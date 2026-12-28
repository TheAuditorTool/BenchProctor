<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleFacilitiesController
{
    public function scheduleFacilities(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $digest = hash('md5', (string)$userInput);
        return response()->json(['digest' => $digest], 200);
    }
}
