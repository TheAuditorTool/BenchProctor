<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $reply = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$data);
        return response()->json(['status' => $reply->status()], 200);
    }
}
