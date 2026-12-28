<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateCreditsController
{
    public function activateCredits(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->header('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $caption = (string)$data;
        if (strlen($caption) > 0 && in_array($caption[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $caption = "'" . $caption;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $caption) . '",data' . "\n", FILE_APPEND);
        return response()->json(['label' => $peerField, 'ok' => 1]);
    }
}
