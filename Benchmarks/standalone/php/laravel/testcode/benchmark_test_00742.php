<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = ($userInput !== null) ? $userInput : '';
        $document = json_decode((string)$data, true);
        return response()->json(['document' => $document], 200);
    }
}
