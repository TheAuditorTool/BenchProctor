<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateToursController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $section = curl_init((string)$data);
        curl_setopt_array($section, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($section);
        $status = curl_getinfo($section, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
