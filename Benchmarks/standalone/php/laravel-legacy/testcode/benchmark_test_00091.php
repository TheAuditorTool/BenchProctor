<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceInstallmentsController
{
    public function priceInstallments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$processed . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
