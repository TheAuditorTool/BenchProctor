<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00116Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = vsprintf('%1$s', [$userInput]);
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{{ $comment }}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
