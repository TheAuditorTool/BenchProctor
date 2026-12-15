<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyEstimatesController
{
    public function tallyEstimates(Request $request)
    {
        $userInput = $request->getContent();
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
