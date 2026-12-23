<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleDepositsController
{
    public function scheduleDeposits(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $panel = crc32((string)$data);
        $digest = sprintf('%08x', $panel);
        return response()->json(['digest' => $digest], 200);
    }
}
