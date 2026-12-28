<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $piece = '/var/app/data/' . basename($data);
        $contentGroup = rename('/var/app/uploads/incoming.tmp', (string)$piece);
        return response()->json(['moved' => $contentGroup], 200);
    }
}
