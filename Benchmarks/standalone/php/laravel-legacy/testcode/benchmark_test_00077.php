<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00077Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = '';
        foreach (explode(',', $userInput) as $token) { $data = $token; }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
