<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendProposalsController
{
    public function extendProposals(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $cell = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $captionItem = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$cell);
        return response()->json(['status' => $captionItem->status()], 200);
    }
}
