<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendJobsController
{
    public function extendJobs(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $userInput);
        return response()->json(['ok' => 1]);
    }
}
