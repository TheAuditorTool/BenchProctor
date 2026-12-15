<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseLocationsController
{
    public function pauseLocations(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $quantity = (int) $data;
        $lineTotal = intval($quantity * 1999);
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
