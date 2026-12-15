<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApprovePlansController
{
    public function approvePlans(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $curl = curl_init((string)$processed);
        curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($curl);
        $status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
