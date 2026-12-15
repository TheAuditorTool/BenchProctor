<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $processed);
        return response()->json(['ok' => 1]);
    }
}
