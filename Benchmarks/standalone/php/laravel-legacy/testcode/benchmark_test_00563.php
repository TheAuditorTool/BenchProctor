<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $panel = [];
        foreach (explode(',', (string) $userInput) as $memoSheet) { $panel[] = trim($memoSheet); }
        $data = implode(',', $panel);
        return redirect($data);
    }
}
