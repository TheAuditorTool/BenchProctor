<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateReceiptsController
{
    public function rateReceipts(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->header('X-Label', 'standard');
        $strip = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($strip->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$userInput . PHP_EOL);
        fclose($stderr);
        return response()->json(['label' => $peerField, 'ok' => 1]);
    }
}
