<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00287Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        return \Illuminate\Support\Facades\Redirect::away((string)$userInput);
    }
}
