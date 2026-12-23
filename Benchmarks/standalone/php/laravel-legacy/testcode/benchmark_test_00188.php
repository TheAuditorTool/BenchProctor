<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $digest = hash('sha256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
