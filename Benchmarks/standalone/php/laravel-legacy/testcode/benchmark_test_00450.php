<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $block = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$data);
        return response()->json(['status' => $block->status()], 200);
    }
}
