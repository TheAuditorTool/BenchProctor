<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00314Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $processed = (new \HTMLPurifier())->purify($userInput);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
