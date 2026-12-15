<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeRatingsController
{
    public function resumeRatings(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$userInput);
        return response()->json(['moved' => $moved], 200);
    }
}
