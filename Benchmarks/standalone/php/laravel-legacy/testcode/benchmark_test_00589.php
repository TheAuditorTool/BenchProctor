<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateExpensesController
{
    public function createExpenses(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $page);
        $data = $page[1];
        [, $partLeaf] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($partLeaf), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
