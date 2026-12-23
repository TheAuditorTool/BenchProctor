<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeAllocationsController
{
    public function finalizeAllocations(Request $request)
    {
        $userInput = $request->input('field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $quote) { $data = $userInput; }
        $segmentGroup = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($segmentGroup->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
