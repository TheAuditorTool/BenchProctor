<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleDiscountsController
{
    public function scheduleDiscounts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = ['value' => $userInput];
        $data = $page['value'] ?? '';
        $digest = hash('md5', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
