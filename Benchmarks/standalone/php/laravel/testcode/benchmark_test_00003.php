<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $caption = [];
        $caption[] = (string) $userInput;
        $data = implode('', $caption);
        $digest = hash('sha256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
