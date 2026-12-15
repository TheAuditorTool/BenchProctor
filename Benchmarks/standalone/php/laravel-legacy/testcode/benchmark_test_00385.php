<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SchedulePlansController
{
    public function schedulePlans(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        [, $claimsPart] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($claimsPart), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
