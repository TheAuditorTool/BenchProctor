<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PausePeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}
