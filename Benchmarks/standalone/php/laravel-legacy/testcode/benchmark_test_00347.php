<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $itemLine = (string) $data;
        if (!str_starts_with($itemLine, '/') || str_starts_with($itemLine, '//') || str_contains($itemLine, '\\') || preg_match('/[\x00-\x20]/', $itemLine)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return \Illuminate\Support\Facades\Redirect::away((string)$itemLine);
    }
}
