<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $content = ['value' => $userInput];
        $data = $content['value'] ?? '';
        $partEntry = curl_init((string)$data);
        curl_setopt_array($partEntry, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($partEntry);
        $status = curl_getinfo($partEntry, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
