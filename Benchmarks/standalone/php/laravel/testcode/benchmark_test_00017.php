<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendAllocationsController
{
    public function suspendAllocations(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $caption = explode(',', $userInput);
        $data = implode(' ', $caption);
        $fieldBlock = '/var/app/data/' . basename($data);
        $content = file_get_contents($fieldBlock);
        return response()->json(['content' => $content], 200);
    }
}
