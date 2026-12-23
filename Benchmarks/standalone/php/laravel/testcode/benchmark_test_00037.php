<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $panel) { $parts[] = trim($panel); }
        $data = implode(',', $parts);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
