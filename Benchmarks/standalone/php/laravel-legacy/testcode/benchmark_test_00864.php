<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateReviewsController
{
    public function activateReviews(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $phrase = (float)$userInput;
        $result = eval('return ' . (string)$phrase . ';');
        return response()->json(['result' => $result], 200);
    }
}
