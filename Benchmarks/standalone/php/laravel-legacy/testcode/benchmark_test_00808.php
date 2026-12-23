<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyTeamsController
{
    public function notifyTeams(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $claims = openssl_decrypt((string)$userInput, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
