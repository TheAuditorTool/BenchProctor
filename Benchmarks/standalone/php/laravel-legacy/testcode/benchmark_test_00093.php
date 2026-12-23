<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitSegmentsController
{
    public function splitSegments(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $upload = $request->file((string)$userInput);
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
