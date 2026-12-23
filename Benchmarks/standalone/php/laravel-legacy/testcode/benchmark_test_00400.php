<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReschedulePlansController
{
    public function reschedulePlans(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $chunk = (float)$data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$chunk . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
