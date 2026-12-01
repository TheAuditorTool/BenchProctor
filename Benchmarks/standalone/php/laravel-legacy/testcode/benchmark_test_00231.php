<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00231Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        [$data] = [$userInput, 'http'];
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $processed]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
