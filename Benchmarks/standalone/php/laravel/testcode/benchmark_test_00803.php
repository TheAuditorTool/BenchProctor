<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListRewardsController
{
    public function listRewards(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $caption = [];
        $caption[] = (string) $userInput;
        $data = implode('', $caption);
        $digest = hash('md5', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
