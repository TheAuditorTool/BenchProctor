<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
