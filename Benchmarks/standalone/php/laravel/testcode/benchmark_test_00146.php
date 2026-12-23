<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = sprintf('%s', $userInput);
        $upload = $request->file((string)$data);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['name' => $value], 200);
    }
}
