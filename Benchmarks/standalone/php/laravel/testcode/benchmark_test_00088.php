<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00088Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}
