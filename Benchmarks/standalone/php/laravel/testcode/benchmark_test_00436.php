<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateReviewsController
{
    public function duplicateReviews(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $slot['value'];
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
