<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00203Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $thunk = function () use ($userInput) { return trim($userInput); };
        $data = $thunk();
        $processed = (new \HTMLPurifier())->purify($data);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
