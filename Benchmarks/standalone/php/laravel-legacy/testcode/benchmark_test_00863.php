<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $upload = $request->file((string)$userInput);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['name' => $value], 200);
    }
}
