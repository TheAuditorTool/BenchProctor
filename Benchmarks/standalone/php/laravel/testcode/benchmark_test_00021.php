<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateCreditsController
{
    public function createCredits(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = ($userInput !== null) ? $userInput : '';
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
