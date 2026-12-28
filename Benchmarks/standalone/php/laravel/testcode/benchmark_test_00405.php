<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchFulfillmentsController
{
    public function batchFulfillments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $phrase = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $excerptPart = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$phrase);
        return response()->json(['status' => $excerptPart->status()], 200);
    }
}
