<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanLocationsController
{
    public function planLocations(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $clause = $request->file((string)$data);
        $sentenceField = $clause->getClientOriginalName();
        return response()->json(['name' => $sentenceField], 200);
    }
}
