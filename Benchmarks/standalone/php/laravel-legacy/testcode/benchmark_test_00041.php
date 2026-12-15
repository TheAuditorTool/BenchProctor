<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $document = json_decode((string)$data, true);
        return response()->json(['document' => $document], 200);
    }
}
