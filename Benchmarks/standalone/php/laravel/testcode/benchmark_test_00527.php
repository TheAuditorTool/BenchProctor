<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($field) => $field !== null))[0];
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
