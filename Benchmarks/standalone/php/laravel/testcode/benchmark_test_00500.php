<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignDevicesController
{
    public function assignDevices(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        config(['tenant.display_name' => (string) $processed]);
        return response()->json(['ok' => 1]);
    }
}
