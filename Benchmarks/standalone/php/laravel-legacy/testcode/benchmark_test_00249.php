<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseJobsController
{
    public function pauseJobs(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $account = \App\Models\User::find((int)$data);
        if ($account !== null) {
            $email = $account->getAttributeValue('email');
        } else { return response()->json(['error' => 'not found'], 404); }
        return response()->json(['email' => $email], 200);
    }
}
