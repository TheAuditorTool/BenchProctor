<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitProgramsController
{
    public function submitPrograms(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = explode(',', $userInput);
        $data = implode(' ', $listing);
        if (!preg_match('#^[\\w\\s./:-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stripUnit = popen('whois -- ' . (string)$data, 'r');
        $row = stream_get_contents($stripUnit);
        pclose($stripUnit);
        return response()->json(['record' => $row], 200);
    }
}
