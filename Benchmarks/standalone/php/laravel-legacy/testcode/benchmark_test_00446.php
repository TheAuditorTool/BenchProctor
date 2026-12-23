<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        [$data] = explode("\0", (string) $userInput, 2);
        $document = json_decode((string)$data, true);
        return response()->json(['document' => $document], 200);
    }
}
