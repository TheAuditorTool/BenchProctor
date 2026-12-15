<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleVendorsController
{
    public function rescheduleVendors(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $upload = $request->file((string)$data);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['name' => $value], 200);
    }
}
