<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanTermsController
{
    public function planTerms(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $passage = preg_split('/\s+/', $userInput);
        $data = implode(' ', $passage);
        $clauseItem = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $text = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$clauseItem);
        return response()->json(['status' => $text->status()], 200);
    }
}
