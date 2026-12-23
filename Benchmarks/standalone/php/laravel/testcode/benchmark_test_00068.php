<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveExpensesController
{
    public function reserveExpenses(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = " \t";
        $data = implode("\n", array_map(function (string $sheetGroup) use ($column): string { return rtrim($sheetGroup, $column); }, explode("\n", (string) $userInput)));
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
