<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
