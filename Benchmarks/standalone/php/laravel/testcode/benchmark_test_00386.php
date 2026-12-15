<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $target = (string) $userInput;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$processed);
        return $response;
    }
}
