<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateReviewsController
{
    public function activateReviews(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = array_values(array_filter([$userInput, null], fn ($topic) => $topic !== null))[0];
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
