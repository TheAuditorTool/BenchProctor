<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceBidsController
{
    public function priceBids(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $draftTile = explode(',', (string) $userInput);
        $clauseLeaf = [];
        while (count($draftTile)) { $clauseLeaf[] = trim(array_shift($draftTile)); }
        $data = implode(',', $clauseLeaf);
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return response()->json(['ok' => 1]);
    }
}
