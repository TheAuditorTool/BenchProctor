<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = ($userInput !== null) ? $userInput : '';
        $upload = $request->file((string)$data);
        if ($upload === null) { return response()->json(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
