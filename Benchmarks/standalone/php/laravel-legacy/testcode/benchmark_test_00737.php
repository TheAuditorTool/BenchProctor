<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $upload = $request->file((string)$data);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['name' => $value], 200);
    }
}
